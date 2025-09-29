const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// You may hash passwords in pre-save hook (recommend bcrypt)

module.exports = mongoose.model("Admin", adminSchema);
