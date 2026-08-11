const express = require("express");
const router = express.Router();
const middleware = require("../middleware/authMiddleware")

const {registerUser, loginUser, deleteUser} = require("../controllers/authController");

router.post("/register",registerUser);
router.post("/login", loginUser)
router.get("/profile", middleware, (req, res) => {
    res.json({
        message:"This is a protected route",
        user:req.user
    });
});
router.delete("/delete", middleware, deleteUser);

module.exports = router;