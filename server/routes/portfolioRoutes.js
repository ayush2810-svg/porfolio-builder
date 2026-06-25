const express = require("express");
const router = express.Router();
const {createPortfolio, getMyPortfolios, deletePortfolio, updatePortfolio, getPortfolioById, getPortfolioByUsername, getPortfolioBySlug} = require("../controllers/portfolioController");
const upload = require("../upload");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/create", authMiddleware, upload.fields([
  { name:"profileImage", maxCount:1 },
  { name:"resume", maxCount:1 }
]), createPortfolio);
router.get("/my-portfolio", authMiddleware, getMyPortfolios);
router.delete("/delete/:id", authMiddleware, deletePortfolio);
router.put("/update/:id", authMiddleware, updatePortfolio);
router.get("/:id", getPortfolioById);
router.get("/portfolio/:username", getPortfolioByUsername);
router.get("/:slug",getPortfolioBySlug);
module.exports = router;