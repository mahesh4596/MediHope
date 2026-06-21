const mongoose = require("mongoose");

var medicineSchema = {
  emailid: { type: String, required: true},
  contactno: { type: String, required: true},
  medicine: { type: String, required: true },
  company: String,
  expdate: Date,
  packing: String,
  qty: Number,
  info: String
}

var ver = {
    versionKey: false, // to avoid __v field in table come by default
};

// medicineSchema.index({ emailid: 1, medecine: 1 }, { unique: true });

var medicineSchema = new mongoose.Schema(medicineSchema, ver);
const MedColRef = mongoose.model("medicines", medicineSchema);

module.exports = MedColRef;
