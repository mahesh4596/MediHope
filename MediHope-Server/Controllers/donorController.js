const path = require("path");
const DonorColRef = require('../modals/donorModel');
const cloudinary = require("cloudinary").v2;

// Cloudinary Configuration
cloudinary.config({ 
        cloud_name: process.env.cloudinary_cloud_name,
        api_key: process.env.cloudinary_api_key,
        api_secret: process.env.cloudinary_api_secret // Click 'View API Keys' above to copy your API secret
});

// ✅ Save (Signup Donor)
async function doSignupPost(req, resp) {
  try {
    const { emailid } = req.body;

    // Check if donor already exists
    const existingDonor = await DonorColRef.findOne({ emailid });
    if (existingDonor) {
      return resp.json({
        status: false,
        msg: "Account already exists. Please update instead."
      });
    }

    // Upload files (if any)
    let pic1 = "nopic.jpg", pic2 = "nopic.jpg";

    if (req.files && req.files.adhaarpic) {
      const p1 = path.join(__dirname, "..", "uploads", req.files.adhaarpic.name);
      await req.files.adhaarpic.mv(p1);
      const upload1 = await cloudinary.uploader.upload(p1);
      pic1 = upload1.url;
    }

    if (req.files && req.files.profilepic) {
      const p2 = path.join(__dirname, "..", "uploads", req.files.profilepic.name);
      await req.files.profilepic.mv(p2);
      const upload2 = await cloudinary.uploader.upload(p2);
      pic2 = upload2.url;
    }

    // Create donor object and save
    req.body.adhaarpic = pic1;
    req.body.profilepic = pic2;

    const donor = new DonorColRef(req.body);
    const doc = await donor.save();

    return resp.json({
      status: true,
      msg: "Donor saved successfully!",
      obj: doc
    });

  } catch (err) {
    console.error("Signup Error:", err);
    return resp.json({
      status: false,
      msg: err.message
    });
  }
}

// ✅ Fetch (By Email)
async function getDonorByEmail(req, resp) {
  try {
    const donor = await DonorColRef.findOne({ emailid: req.params.email });
    if (!donor) return resp.json({ status: false, msg: "Donor not found" });
    resp.json({ status: true, msg: "Donor found", obj: donor });
  } catch (err) {
    resp.json({ status: false, msg: err.message });
  }
}

// ✅ Fetch All Donors
async function fetchAll(req, resp) {
  try {
    const donors = await DonorColRef.find({});
    resp.json({ status: true, msg: "Donors fetched successfully", data: donors });
  } catch (err) {
    resp.json({ status: false, msg: err.message });
  }
}

// ✅ Update
async function doUpdatePost(req, resp) {
  let pic1, pic2;

  const existing = await DonorColRef.findOne({ emailid: req.body.emailid });
  if (!existing) return resp.json({ status: false, msg: "Donor not found for update" });

  if (req.files && req.files.adhaarpic) {
    const p1 = path.join(__dirname, "..", "uploads", req.files.adhaarpic.name);
    await req.files.adhaarpic.mv(p1);
    const upload1 = await cloudinary.uploader.upload(p1);
    pic1 = upload1.url;
  } else {
    pic1 = existing.adhaarpic;
  }

  if (req.files && req.files.profilepic) {
    const p2 = path.join(__dirname, "..", "uploads", req.files.profilepic.name);
    await req.files.profilepic.mv(p2);
    const upload2 = await cloudinary.uploader.upload(p2);
    pic2 = upload2.url;
  } else {
    pic2 = existing.profilepic;
  }

  req.body.adhaarpic = pic1;
  req.body.profilepic = pic2;

  await DonorColRef.updateOne({ emailid: req.body.emailid }, { $set: req.body })
    .then(doc => resp.json({ status: true, msg: "Donor updated", obj: doc }))
    .catch(err => resp.json({ status: false, msg: err.message }));
}

module.exports = { doSignupPost, getDonorByEmail, doUpdatePost, fetchAll };
