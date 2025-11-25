const router = require("express").Router();
const studentCtrl = require("../controllers/studentController");

router.post("/login", studentCtrl.loginStudent);
router.get("/details/:roll", studentCtrl.getStudentDetails);
router.get("/notes/:roll", studentCtrl.getStudentNotes);

module.exports = router;
