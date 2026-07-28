// MODELO (Repository) — Correspondencia (HU-1, HU-2, HU-18, HU-19)
const pool = require("../config/db");

// Genera un folio unico por tipo y año: E-2026-0001 / S-2026-0001
async function siguienteFolio(tipo) {
  const prefijo = tipo === "entrada" ? "E" : "S";
  const anio = new Date().getFullYear();
  const patron = `${prefijo}-${anio}-%`;

  const r = await pool.query(
    "SELECT folio FROM correspondencia WHERE folio LIKE $1 ORDER BY id DESC LIMIT 1",
    [patron]
  );

  let consecutivo = 1;
  if (r.rows.length > 0) {
    consecutivo = parseInt(r.rows[0].folio.split("-")[2], 10) + 1;
  }
  return `${prefijo}-${anio}-${String(consecutivo).padStart(4, "0")}`;
}

async function crear({ folio, tipo, remitente, destinatario, asunto, recibido_por, anexos, confidencial, estado, creado_por }) {
  const r = await pool.query(
    `INSERT INTO correspondencia
     (folio, tipo, remitente, destinatario, asunto, recibido_por, anexos, confidencial, estado, creado_por)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     RETURNING *`,
    [folio, tipo, remitente, destinatario, asunto, recibido_por, anexos, confidencial || false, estado, creado_por]
  );
  return r.rows[0];
}

async function marcarEntregada(id) {
  await pool.query("UPDATE correspondencia SET estado='entregada' WHERE id=$1", [id]);
}

// Busqueda con filtros dinamicos (HU-18)
async function buscar(filtros, usuario) {
  const { folio, tipo, estado, desde, hasta, texto } = filtros;
  const condiciones = [];
  const valores = [];
  let i = 1;

  if (folio) { condiciones.push(`folio ILIKE $${i++}`); valores.push(`%${folio}%`); }
  if (tipo) { condiciones.push(`tipo = $${i++}`); valores.push(tipo); }
  if (estado) { condiciones.push(`estado = $${i++}`); valores.push(estado); }
  if (desde) { condiciones.push(`fecha_hora >= $${i++}`); valores.push(desde); }
  if (hasta) { condiciones.push(`fecha_hora <= $${i++}`); valores.push(hasta); }
  if (texto) {
    condiciones.push(`(remitente ILIKE $${i} OR destinatario ILIKE $${i} OR asunto ILIKE $${i})`);
    valores.push(`%${texto}%`);
    i++;
  }

  // HU-18 + HU-23: el rol UA/AA solo ve la correspondencia DIRIGIDA A SU ÁREA.
  // El destinatario se guarda como el nombre del área (viene del catálogo),
  // así que comparamos contra el nombre del área asignada al usuario. La
  // subconsulta resuelve el nombre del área a partir del id del usuario, de
  // modo que el filtro es por área y no por quién capturó el documento.
  if (usuario.rol === "personal_uaaa") {
    condiciones.push(
      `destinatario = (SELECT a.nombre FROM areas a
                       JOIN usuarios u ON u.area_id = a.id
                       WHERE u.id = $${i++})`
    );
    valores.push(usuario.id);
  }

  const where = condiciones.length ? "WHERE " + condiciones.join(" AND ") : "";
  const r = await pool.query(
    `SELECT * FROM correspondencia ${where} ORDER BY fecha_hora DESC LIMIT 200`,
    valores
  );
  return r.rows;
}

async function buscarPorId(id) {
  const r = await pool.query("SELECT id, folio FROM correspondencia WHERE id=$1", [id]);
  return r.rows[0] || null;
}

module.exports = { siguienteFolio, crear, marcarEntregada, buscar, buscarPorId };
