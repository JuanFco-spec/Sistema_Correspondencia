// CONTROLADOR — Login (HU-16)
// Solo lógica de negocio (verificar contraseña, firmar token).
// El acceso a la base de datos lo hace el MODELO (usuarioModel).
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const usuarioModel = require("../models/usuarioModel");
require("dotenv").config();

async function login(req, res) {
  const { usuario, password } = req.body;

  if (!usuario || !password) {
    return res.status(400).json({ ok: false, error: "Faltan usuario o contraseña" });
  }

  try {
    const u = await usuarioModel.buscarPorUsuario(usuario);
    if (!u) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña incorrectos" });
    }

    const coincide = await bcrypt.compare(password, u.password);
    if (!coincide) {
      return res.status(401).json({ ok: false, error: "Usuario o contraseña incorrectos" });
    }

    const token = jwt.sign(
      { id: u.id, usuario: u.usuario, rol: u.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES || "8h" }
    );

    res.json({
      ok: true,
      data: {
        token,
        usuario: { id: u.id, nombre: u.nombre, usuario: u.usuario, rol: u.rol },
      },
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = { login };
