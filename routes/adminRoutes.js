const router = require("express").Router();
const adminCtrl = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");

router.post("/register", adminCtrl.registerAdmin);
router.post("/login", adminCtrl.loginAdmin);

router.post("/student", auth, adminCtrl.addStudent);
router.get("/students", auth, adminCtrl.getStudents);
router.put("/student/:id", auth, adminCtrl.updateStudent);
router.delete("/student/:id", auth, adminCtrl.deleteStudent);

module.exports = router;
