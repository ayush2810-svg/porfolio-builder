const express = require("express");
const { generateResume, getResume, deleteResume, getResumeById, updateResume, createResume} = require("../controllers/resumeController");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware")

router.post("/generate/:portfolioId", authMiddleware, generateResume);
router.post("/create", authMiddleware, createResume);
router.get("/my-resumes", authMiddleware, getResume);
router.delete("/deleteResume/:id",authMiddleware, deleteResume);
router.get("/:id", authMiddleware, getResumeById  );
router.put("/:id", authMiddleware, updateResume);
module.exports = router