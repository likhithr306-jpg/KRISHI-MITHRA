const express = require("express");
const router = express.Router();

const {
  register,
  login,
  sendOTP,
  verifyOTP,
  resetPassword,
} = require("../controllers/authController");
const createRateLimiter = require("../middleware/rateLimit");

const authLimiter = createRateLimiter({ windowMs: 60_000, limit: 10, keyPrefix: "auth" });
const otpLimiter = createRateLimiter({ windowMs: 60_000, limit: 5, keyPrefix: "otp" });

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/send-otp", otpLimiter, sendOTP);
router.post("/verify-otp", otpLimiter, verifyOTP);
router.post("/reset-password", otpLimiter, resetPassword);

module.exports = router;