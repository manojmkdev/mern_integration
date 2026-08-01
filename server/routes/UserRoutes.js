const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require("../controllers/UserController");
const { registerValidation, loginValidation } = require("../middleware/validators");
const { protect } = require("../middleware/Auth");

// @route  POST /api/auth/register
router.post("/register", registerValidation, registerUser);

// @route  POST /api/auth/login
router.post("/login", loginValidation, loginUser);

// @route  GET /api/auth/me (requires valid JWT)
router.get("/me", protect, getCurrentUser);

module.exports = router;
