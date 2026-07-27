// MODELO (Repository) — Fichas de gestion y acuse (HU-5)
const pool = require("../config/db");

async function crear(correspondencia_id) {
  const r = await pool.query(
    "INSERT INTO fichas_gestion (correspondencia_id) VALUES ($1) RETURNING *",
    [correspondencia_id]
  );
  return r.rows[0];
}

async function registrarAcuse(id, acuse_nombre, archivo) {
  const r = await pool.query(
    `UPDATE fichas_gestion
     SET acuse_nombre=$1, acuse_fecha_hora=NOW(), acuse_archivo=$2, acusado=TRUE
     WHERE id=$3 RETURNING *`,
    [acuse_nombre, archivo, id]
  );
  return r.rows[0] || null;
}

async function listar() {
  const r = await pool.query(
    `SELECT f.*, c.folio, c.asunto, c.destinatario
     FROM fichas_gestion f
     JOIN correspondencia c ON c.id = f.correspondencia_id
     ORDER BY f.id DESC`
  );
  return r.rows;
}

module.exports = { crear, registrarAcuse, listar };
