const express = require("express");
const { testAI, improveSummary, checkAts, uploadResumeAts } = require("../controllers/aiController");
const authMiddleware = require("../middleware/authMiddleware")
const router = express.Router();
const multer = require("multer");

const upload = multer({
    dest: "uploads/",
});

router.get("/test", testAI);
router.post("/improveSummary", improveSummary);
router.post("/ats", authMiddleware, checkAts);
router.post("/ats/uploads", upload.single("resume"), uploadResumeAts)

module.exports = router;