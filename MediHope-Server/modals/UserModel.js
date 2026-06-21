const mongoose = require("mongoose");

var userSchema = {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['donor', 'recipient'], required: true },
}

var ver = {
      versionKey: false, // to avoid __v field in table come by default
};

var userSchema = new mongoose.Schema(userSchema, ver);
const UserModel = mongoose.model("users", userSchema);

module.exports = UserModel;