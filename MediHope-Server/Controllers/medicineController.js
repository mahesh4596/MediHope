// controllers/medicineController.js
const MedColRef = require("../modals/medicineModel");

// Save New Medicine
async function doSave(req, res) {
  try {
    const med = new MedColRef(req.body);
    await med.save();
    res.json({ status: true, msg: "Medicine saved successfully", obj: med });
  } catch (err) {
    res.json({ status: false, msg: err.message });
  }
}

// Update Existing Medicine by email+medicine
async function doUpdate(req, res) {
  try {
    const filter = { emailid: req.body.emailid, medicine: req.body.medicine };
    const updated = await MedColRef.findOneAndUpdate(filter, req.body, { new: true });
    if (!updated) return res.json({ status: false, msg: "Record not found for update" });
    res.json({ status: true, msg: "Updated successfully", obj: updated });
  } catch (err) {
    res.json({ status: false, msg: err.message });
  }
}

// Fetch All Medicines
async function fetchAll(req, res) {
  try {
    const allMeds = await MedColRef.find();
    res.json({ status: true, data: allMeds });
  } catch (err) {
    res.json({ status: false, msg: err.message });
  }
}

module.exports = { doSave, doUpdate, fetchAll };
