const mongoose = require("mongoose");

const donorObj = {
  emailid: { type: String, required: true, index: true, unique: true },
  name: String,
  age: Number,
  gender: String,
  curaddress: String,
  curcity: String,
  contact: String,
  qualification: String,
  occupation: String,
  adhaarpic: String,
  profilepic: String,
  status: Number, // 0 for pending, 1 for approved, 2 for rejected
};

const ver = {
  versionKey: false // to prevent __v from being added
};

const schema = new mongoose.Schema(donorObj, ver);
const DonorColRef = mongoose.model("donors", schema);

module.exports = DonorColRef;
