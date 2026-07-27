// MODELO (Repository) — Rechazos de correspondencia no oficial (HU-21)
const pool = require("../config/db");

async function crear({ tipo_pieza, motivo, entregada_por, registrado_por }) {
  const r = await pool.query(
    `INSERT INTO rechazos (tipo_pieza, motivo, entregada_por, registrado_por)
     VALUES ($1,$2,$3,$4) RETURNING *`,
    [tipo_pieza, motivo, entregada_por || null, registrado_por]
  );
  return r.rows[0];
}

async function listar() {
  const r = await pool.query(
    `SELECT r.*, u.usuario AS registrado_usuario
     FROM rechazos r
     LEFT JOIN usuarios u ON u.id = r.registrado_por
     ORDER BY r.fecha_hora DESC`
  );
  return r.rows;
}

module.exports = { crear, listar };
