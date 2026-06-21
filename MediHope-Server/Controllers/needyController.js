const path = require("path");
const fs = require("fs");
const NeedyModel = require('../modals/needyModel');
const cloudinary = require("cloudinary").v2;

// Cloudinary Configuration
cloudinary.config({ 
        cloud_name: process.env.cloudinary_cloud_name,
        api_key: process.env.cloudinary_api_key,
        api_secret: process.env.cloudinary_api_secret // Click 'View API Keys' above to copy your API secret
});

// ✅ Save
async function doSave(req, resp) {
  try {
    const { email } = req.body;

    // Check if needy already exists
    const existing = await NeedyModel.findOne({ email });
    if (existing) {
      return resp.json({ status: false, msg: "Account already exists. Please update instead." });
    }

    // Upload Aadhaar front/back if provided
    let frontUrl = "nopic.jpg", backUrl = "nopic.jpg";

    if (req.files?.aadhaarFront) {
      const p1 = path.join(__dirname, "..", "uploads", req.files.aadhaarFront.name);
      await req.files.aadhaarFront.mv(p1);
      const uploadedFront = await cloudinary.uploader.upload(p1);
      frontUrl = uploadedFront.url;
    }

    if (req.files?.aadhaarBack) {
      const p2 = path.join(__dirname, "..", "uploads", req.files.aadhaarBack.name);
      await req.files.aadhaarBack.mv(p2);
      const uploadedBack = await cloudinary.uploader.upload(p2);
      backUrl = uploadedBack.url;
    }

    // Save with image URLs
    req.body.aadhaarFrontUrl = frontUrl;
    req.body.aadhaarBackUrl = backUrl;

    const needy = new NeedyModel(req.body);
    const doc = await needy.save();

    return resp.json({ status: true, msg: "Needy saved successfully!", obj: doc });
  } catch (err) {
    console.error("Save Error:", err);
    return resp.json({ status: false, msg: err.message });
  }
}

// ✅ Fetch
async function getNeedyByEmail(req, resp) {
  try {
    const needy = await NeedyModel.findOne({ email: req.params.email });
    if (!needy) return resp.json({ status: false, msg: "Needy not found" });
    resp.json({ status: true, msg: "Needy found", obj: needy });
  } catch (err) {
    resp.json({ status: false, msg: err.message });
  }
}

// ✅ Update
async function doUpdate(req, resp) {
  try {
    const { email } = req.body;

    const existing = await NeedyModel.findOne({ email });
    if (!existing) return resp.json({ status: false, msg: "Needy not found for update" });

    let frontUrl = existing.aadhaarFrontUrl;
    let backUrl = existing.aadhaarBackUrl;

    if (req.files?.aadhaarFront) {
      const p1 = path.join(__dirname, "..", "uploads", req.files.aadhaarFront.name);
      await req.files.aadhaarFront.mv(p1);
      const uploadedFront = await cloudinary.uploader.upload(p1);
      frontUrl = uploadedFront.url;
    }

    if (req.files?.aadhaarBack) {
      const p2 = path.join(__dirname, "..", "uploads", req.files.aadhaarBack.name);
      await req.files.aadhaarBack.mv(p2);
      const uploadedBack = await cloudinary.uploader.upload(p2);
      backUrl = uploadedBack.url;
    }

    req.body.aadhaarFrontUrl = frontUrl;
    req.body.aadhaarBackUrl = backUrl;

    await NeedyModel.updateOne({ email }, { $set: req.body });

    resp.json({ status: true, msg: "Needy updated successfully!" });
  } catch (err) {
    resp.json({ status: false, msg: err.message });
  }
}

// ✅ Extract Aadhaar data using Google AI
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

async function RajeshBansalKaChirag(imgurl) {
  // Check if API key is properly loaded
  if (!process.env.GOOGLE_API_KEY) {
    throw new Error("Google API key not found. Please check your .env file.");
  }
  
  if (process.env.GOOGLE_API_KEY === "YOUR_GOOGLE_AI_API_KEY_HERE") {
    throw new Error("Please replace YOUR_GOOGLE_AI_API_KEY_HERE with your actual Google AI API key in the .env file.");
  }

  const myprompt = "Read the text on picture and tell all the information in adhaar card and give output STRICTLY in JSON format {adhaar_number:'', name:'', gender:'', dob: ''}. Dont give output as string.";

  const imageResp = await fetch(imgurl).then((response) => response.arrayBuffer());

  const result = await model.generateContent([
    {
      inlineData: {data: Buffer.from(imageResp).toString("base64"), mimeType: "image/jpeg"},
    },
    myprompt,
  ]);
  
  console.log(result.response.text())
  
  const cleaned = result.response.text().replace(/```json|```/g, '').trim();

  const jsonData = JSON.parse(cleaned);

  return jsonData;
}

async function extractFromAadhaar(req, res) {
  try {
    if (!req.files?.aadhaarFront) {
      return res.json({ status: false, msg: "No Aadhaar front image uploaded." });
    }

    // Save file locally
    const file = req.files.aadhaarFront;
    const fileName = file.name;
    const locationToSave = path.join(__dirname, "..", "uploads", fileName);
    
    await file.mv(locationToSave);

    // Upload to cloudinary and extract data
    const cloudResult = await cloudinary.uploader.upload(locationToSave);
    console.log("Cloudinary URL:", cloudResult.url);

    // Extract Aadhaar data using AI
    const jsonData = await RajeshBansalKaChirag(cloudResult.url);

    // Clean up local file
    fs.unlinkSync(locationToSave);

    res.json({ status: true, data: jsonData, msg: "Aadhaar data extracted successfully" });

  } catch (err) {
    console.error("OCR ERROR:", err.message);
    res.json({ 
      status: false, 
      msg: "Error during OCR: " + err.message 
    });
  }
}

// 📦 Aadhaar Back OCR Function
async function extractFromAadhaarBack(req, res) {
  try {
    if (!req.files?.aadhaarBack) {
      return res.json({ status: false, msg: "No Aadhaar back image uploaded." });
    }

    // Save file temporarily
    const file = req.files.aadhaarBack;
    const fileName = file.name;
    const locationToSave = path.join(__dirname, "..", "uploads", fileName);
    
    await file.mv(locationToSave);

    // Upload to Cloudinary
    const cloudResult = await cloudinary.uploader.upload(locationToSave);
    console.log("Cloudinary URL (Back):", cloudResult.url);

    // AI Prompt for extracting address
    const prompt = `Extract only the address from the Aadhaar back image in this format:
    {
      "address": "..."
    }
    Respond strictly in JSON format only.`;

    const imageResp = await fetch(cloudResult.url).then((response) => response.arrayBuffer());

    const result = await model.generateContent([
      {
        inlineData: {
          data: Buffer.from(imageResp).toString("base64"),
          mimeType: "image/jpeg", // or image/png depending on your upload
        },
      },
      prompt,
    ]);

    const cleaned = result.response.text().replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    // Remove temp file
    fs.unlinkSync(locationToSave);

    res.json({ status: true, address: parsed.address || "", msg: "Address extracted successfully" });

  } catch (err) {
    console.error("Back OCR ERROR:", err.message);
    res.json({ status: false, msg: "Error during OCR: " + err.message });
  }
}

// ✅ Get All Needy People
async function getAllNeedy(req, resp) {
  try {
    const allNeedy = await NeedyModel.find();
    resp.json({ status: true, obj: allNeedy });
  } catch (err) {
    console.error("Get All Needy Error:", err);
    resp.json({ status: false, msg: err.message });
  }
}

module.exports = { doSave, getNeedyByEmail, doUpdate, extractFromAadhaar, extractFromAadhaarBack, getAllNeedy };