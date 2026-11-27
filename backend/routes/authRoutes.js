const express = require("express");
const { rateLimit } = require("express-rate-limit");
const authController = require("../controllers/authController");
const requireTrustedOrigin = require("../middleware/requireTrustedOrigin");

const router = express.Router();

// จำกัดคำขอ Login จาก IP เดียวกัน: 10 ครั้งต่อ 15 นาที
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many login attempts. Please try again later.",
  },
});

router.post("/login", requireTrustedOrigin, loginLimiter, authController.login);

router.post("/logout", requireTrustedOrigin, authController.logout);

// Return the account associated with the current session.
router.get("/me", authController.me);

module.exports = router;
