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

// Fetch All Non-Expired Medicines
async function fetchAll(req, res) {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    // Only return medicines that are NOT expired
    const allMeds = await MedColRef.find({ expdate: { $gte: today } });
    res.json({ status: true, data: allMeds });
  } catch (err) {
    res.json({ status: false, msg: err.message });
  }
}

// ✅ Auto-Delete Expired Medicines (called by cron job)
async function deleteExpiredMedicines() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Compare from start of today

    const result = await MedColRef.deleteMany({ expdate: { $lt: today } });

    if (result.deletedCount > 0) {
      console.log(`🗑️  [CRON] Removed ${result.deletedCount} expired medicine(s) at ${new Date().toLocaleString()}`);
    } else {
      console.log(`✅ [CRON] No expired medicines found at ${new Date().toLocaleString()}`);
    }
  } catch (err) {
    console.error("❌ [CRON] Error deleting expired medicines:", err.message);
  }
}

module.exports = { doSave, doUpdate, fetchAll, deleteExpiredMedicines };
