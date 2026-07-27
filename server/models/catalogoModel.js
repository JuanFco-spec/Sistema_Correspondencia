// MODELO (Repository) — Catalogos: areas y destinatarios (HU-17)
const pool = require("../config/db");

// ---------- AREAS ----------
const areas = {
  async listar() {
    const r = await pool.query("SELECT * FROM areas ORDER BY nombre");
    return r.rows;
  },
  async crear({ nombre, persona_asignada }) {
    const r = await pool.query(
      "INSERT INTO areas (nombre, persona_asignada) VALUES ($1,$2) RETURNING *",
      [nombre, persona_asignada || null]
    );
    return r.rows[0];
  },
  async actualizar(id, { nombre, persona_asignada, activo }) {
    const r = await pool.query(
      "UPDATE areas SET nombre=$1, persona_asignada=$2, activo=$3 WHERE id=$4 RETURNING *",
      [nombre, persona_asignada || null, activo !== undefined ? activo : true, id]
    );
    return r.rows[0] || null;
  },
  async eliminar(id) {
    await pool.query("DELETE FROM areas WHERE id=$1", [id]);
  },
};

// ---------- DESTINATARIOS ----------
const destinatarios = {
  async listar() {
    const r = await pool.query("SELECT * FROM destinatarios ORDER BY nombre");
    return r.rows;
  },
  async crear({ nombre, cargo, institucion, domicilio }) {
    const r = await pool.query(
      `INSERT INTO destinatarios (nombre, cargo, institucion, domicilio)
       VALUES ($1,$2,$3,$4) RETURNING *`,
      [nombre, cargo || null, institucion || null, domicilio || null]
    );
    return r.rows[0];
  },
  async actualizar(id, { nombre, cargo, institucion, domicilio }) {
    const r = await pool.query(
      "UPDATE destinatarios SET nombre=$1, cargo=$2, institucion=$3, domicilio=$4 WHERE id=$5 RETURNING *",
      [nombre, cargo || null, institucion || null, domicilio || null, id]
    );
    return r.rows[0] || null;
  },
  async eliminar(id) {
    await pool.query("DELETE FROM destinatarios WHERE id=$1", [id]);
  },
};

module.exports = { areas, destinatarios };
