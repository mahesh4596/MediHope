const mongoose = require('mongoose');

const needySchema = {
  email: { type: String, required: true, unique: true },
  contact: String,
  name: String,
  dob: String,
  gender: String,
  address: String,
  aadhaarFrontUrl: String,
  aadhaarBackUrl: String
};

const ver = {
  versionKey: false // to prevent __v from being added
};

const schema = new mongoose.Schema(needySchema, ver);
const NeedyModel = mongoose.model('needy', schema);

module.exports = NeedyModel;
