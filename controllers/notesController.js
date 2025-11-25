const Notes = require("../models/Notes");

// Upload Notes
exports.uploadNotes = async (req, res) => {
  const { title, description, year, semester } = req.body;

  const notes = new Notes({
    title,
    description,
    year,
    semester,
    department: req.admin.department,
    file: req.file.filename
  });

  await notes.save();
  return res.json({ message: "Notes Uploaded Successfully" });
};

// Get notes for Admin
exports.getNotes = async (req, res) => {
  const notes = await Notes.find({
    department: req.admin.department
  });
  res.json(notes);
};

// Delete notes
exports.deleteNotes = async (req, res) => {
  await Notes.findByIdAndDelete(req.params.id);
  res.json({ message: "Notes Deleted" });
};
