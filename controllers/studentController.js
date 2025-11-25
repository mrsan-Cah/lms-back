const Student = require("../models/Student");
const Notes = require("../models/Notes");

// Student Login
exports.loginStudent = async (req, res) => {
  const { roll, dob } = req.body;

  const student = await Student.findOne({ roll, dob });
  if (!student) return res.json({ message: "Invalid Login" });

  return res.json({ message: "Login Success", student });
};

// Student Details
exports.getStudentDetails = async (req, res) => {
  const student = await Student.findOne({ roll: req.params.roll });
  res.json(student);
};

// Student Notes
exports.getStudentNotes = async (req, res) => {
  const student = await Student.findOne({ roll: req.params.roll });

  const notes = await Notes.find({
    department: student.department,
    year: student.year,
    semester: student.semester
  });

  res.json(notes);
};
