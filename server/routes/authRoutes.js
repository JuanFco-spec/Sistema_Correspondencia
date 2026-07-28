const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");
const rateLimit = require("express-rate-limit");

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 10, // limite de 10 peticiones por IP
  message: { ok: false, error: "Demasiados intentos de inicio de sesión, intente más tarde." }
});

// POST /api/auth/login
router.post("/login", loginLimiter, login);

module.exports = router;
