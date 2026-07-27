// MODELO (Repository) — Usuarios (HU-16)
// Aqui vive TODO el SQL de la tabla usuarios. El controlador no sabe SQL,
// solo pide "buscame por usuario", "crea", "lista".
const pool = require("../config/db");

async function buscarPorUsuario(usuario) {
  const r = await pool.query(
    "SELECT id, nombre, usuario, password, rol FROM usuarios WHERE usuario = $1",
    [usuario]
  );
  return r.rows[0] || null;
}

async function existeCorreoOUsuario(correo, usuario) {
  const r = await pool.query(
    "SELECT 1 FROM usuarios WHERE correo = $1 OR usuario = $2",
    [correo, usuario]
  );
  return r.rows.length > 0;
}

async function crear({ nombre, apellido, correo, telefono, usuario, passwordHash, rol }) {
  const r = await pool.query(
    `INSERT INTO usuarios (nombre, apellido, correo, telefono, usuario, password, rol)
     VALUES ($1,$2,$3,$4,$5,$6,$7)
     RETURNING id, nombre, apellido, correo, telefono, usuario, rol, creado_en`,
    [nombre, apellido, correo, telefono, usuario, passwordHash, rol]
  );
  return r.rows[0];
}

async function listar() {
  const r = await pool.query(
    "SELECT id, nombre, apellido, correo, telefono, usuario, rol, creado_en FROM usuarios ORDER BY id"
  );
  return r.rows;
}

module.exports = { buscarPorUsuario, existeCorreoOUsuario, crear, listar };
