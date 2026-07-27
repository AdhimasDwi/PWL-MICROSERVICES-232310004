const express = require("express");
const passport = require("passport");
const router = express.Router();
const authController = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware"); // 1. Tambah Impor Middleware

// Test Endpoint
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Auth Route Working",
  });
});

// Login Manual
router.post("/login", authController.login);

// --- Google OAuth Routes ---
// Endpoint 1: Redirect ke halaman Login Google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Endpoint 2: Callback setelah user berhasil Login di Google
router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/auth/login-failed" }),
  authController.googleCallback
);

// Callback jika gagal
router.get("/login-failed", (req, res) => {
  res.status(401).json({ success: false, message: "Google Auth Failed" });
});

// --- Endpoint Testing Bearer Token ---
router.get("/me", verifyToken, (req, res) => {
  res.json({
    success: true,
    message: "Berhasil mengakses protected route dengan Bearer Token!",
    user: req.user,
  });
});

module.exports = router;