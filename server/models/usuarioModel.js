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

async function crear({ nombre, apellido, correo, telefono, usuario, passwordHash, rol, area_id }) {
  const r = await pool.query(
    `INSERT INTO usuarios (nombre, apellido, correo, telefono, usuario, password, rol, area_id)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
     RETURNING id, nombre, apellido, correo, telefono, usuario, rol, area_id, creado_en`,
    [nombre, apellido, correo, telefono, usuario, passwordHash, rol, area_id || null]
  );
  return r.rows[0];
}

async function listar() {
  // LEFT JOIN para traer el nombre del área asignada (HU-23) sin perder los
  // usuarios que no tienen área (admin, encargado, personal_uc).
  const r = await pool.query(
    `SELECT u.id, u.nombre, u.apellido, u.correo, u.telefono, u.usuario, u.rol,
            u.area_id, a.nombre AS area_nombre, u.creado_en
     FROM usuarios u
     LEFT JOIN areas a ON a.id = u.area_id
     ORDER BY u.id`
  );
  return r.rows;
}

module.exports = { buscarPorUsuario, existeCorreoOUsuario, crear, listar };
