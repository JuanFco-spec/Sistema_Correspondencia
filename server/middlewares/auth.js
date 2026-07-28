// Verifica el token JWT que envia el frontend en cada peticion protegida.
const jwt = require("jsonwebtoken");
require("dotenv").config();

function verificarToken(req, res, next) {
  const header = req.headers["authorization"] || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ ok: false, error: "No hay token, inicia sesion" });
  }

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = datos; // { id, usuario, rol }
    next();
  } catch (e) {
    return res.status(401).json({ ok: false, error: "El inicio de sesión expiró" });
  }
}

module.exports = { verificarToken };
