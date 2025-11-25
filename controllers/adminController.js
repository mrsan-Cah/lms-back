const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Notes = require("../models/Notes");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin Register
exports.registerAdmin = async (req, res) => {
  const { name, username, password, department } = req.body;

  const exists = await Admin.findOne({ username });
  if (exists) return res.json({ message: "Username Already Exists" });

  const hashedPass = await bcrypt.hash(password, 10);

  const admin = new Admin({
    name,
    username,
    password: hashedPass,
    department
  });

  await admin.save();
  return res.json({ message: "Admin Registered Successfully" });
};

// Admin Login
exports.loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) return res.json({ message: "User Not Found" });

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.json({ message: "Wrong Password" });

  const token = jwt.sign(
    { id: admin._id, department: admin.department },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return res.json({ message: "Login Success", token });
};

// Add Student
exports.addStudent = async (req, res) => {
  const { name, roll, dob, year, semester } = req.body;

  const exists = await Student.findOne({ roll });
  if (exists) return res.json({ message: "Roll No Already Exists" });

  const student = new Student({
    name,
    roll,
    dob,
    year,
    semester,
    department: req.admin.department
  });

  await student.save();
  return res.json({ message: "Student Added Successfully" });
};

// Manage Students
exports.getStudents = async (req, res) => {
  const students = await Student.find({
    department: req.admin.department
  });
  return res.json(students);
};

// Update Student
exports.updateStudent = async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  return res.json({ message: "Student Updated" });
};

// Delete Student
exports.deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  return res.json({ message: "Student Deleted" });
};
