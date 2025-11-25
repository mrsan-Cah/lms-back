const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  roll: { type: String, unique: true },
  dob: String,
  year: Number,
  semester: Number,
  department: String
});

module.exports = mongoose.model("Student", studentSchema);
