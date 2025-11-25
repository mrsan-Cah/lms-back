const mongoose = require("mongoose");

const notesSchema = new mongoose.Schema({
  title: String,
  description: String,
  department: String,
  year: Number,
  semester: Number,
  file: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notes", notesSchema);
