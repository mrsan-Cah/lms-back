const router = require("express").Router();
const notesCtrl = require("../controllers/notesController");
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.post("/upload", auth, upload.single("file"), notesCtrl.uploadNotes);
router.get("/", auth, notesCtrl.getNotes);
router.delete("/:id", auth, notesCtrl.deleteNotes);

module.exports = router;
