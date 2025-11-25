const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  name: String,
  username: { type: String, unique: true },
  password: String,
  department: String
});

module.exports = mongoose.model("Admin", adminSchema);
