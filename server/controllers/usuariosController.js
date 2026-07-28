// CONTROLADOR — Usuarios (HU-16)
// Lógica de negocio (validaciones, cifrado). El SQL vive en usuarioModel.
const bcrypt = require("bcryptjs");
const usuarioModel = require("../models/usuarioModel");

const ROLES_VALIDOS = ["administrador", "encargado", "personal_uc", "personal_uaaa"];

// Normaliza el usuario: minusculas, espacios a guion bajo, sin caracteres especiales
function normalizarUsuario(texto) {
  return texto
    .toLowerCase()
    .replace(/\s+/g, "_")
    .replace(/[^a-z0-9_]/g, "");
}

async function crearUsuario(req, res) {
  let { nombre, apellido, correo, telefono, usuario, password, rol, area_id } = req.body;

  if (!nombre || !apellido || !correo || !usuario || !password || !rol) {
    return res.status(400).json({ ok: false, error: "Faltan campos obligatorios" });
  }
  if (!ROLES_VALIDOS.includes(rol)) {
    return res.status(400).json({ ok: false, error: "Rol no valido" });
  }
  // HU-23: el Personal de UA/AA debe estar ligado a un área para poder ver
  // luego solo la correspondencia dirigida a esa área. Para los demás roles
  // el área es irrelevante y se guarda como null.
  if (rol === "personal_uaaa" && !area_id) {
    return res.status(400).json({ ok: false, error: "El Personal de UA/AA requiere un área asignada" });
  }
  if (rol !== "personal_uaaa") area_id = null;

  usuario = normalizarUsuario(usuario);

  try {
    if (await usuarioModel.existeCorreoOUsuario(correo, usuario)) {
      return res.status(409).json({ ok: false, error: "El correo o usuario ya existe" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const nuevo = await usuarioModel.crear({
      nombre, apellido, correo, telefono, usuario, passwordHash, rol, area_id,
    });

    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function listarUsuarios(req, res) {
  try {
    const usuarios = await usuarioModel.listar();
    res.json({ ok: true, data: usuarios });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = { crearUsuario, listarUsuarios };
