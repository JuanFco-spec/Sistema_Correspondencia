// ============================================================
// SEED — Ejemplo completo para la demostración (guion del maestro)
//
// Deja lista TODA la escena de la presentación:
//   • Área "Recursos Humanos"
//   • 4 usuarios (uno por rol), con contraseña cifrada (bcrypt)
//   • laura_rh (UA/AA) ligada al área Recursos Humanos (HU-23)
//   • Correspondencia de ejemplo DIRIGIDA a Recursos Humanos, para que
//     laura_rh sí vea algo al consultar (y no una lista vacía)
//
// Es idempotente: se puede correr varias veces sin duplicar datos.
//
// Uso:   cd server && npm run seed
// ============================================================
const bcrypt = require("bcryptjs");
const pool = require("./config/db");
const usuarioModel = require("./models/usuarioModel");
const correspondenciaModel = require("./models/correspondenciaModel");

// ---------- Funciones auxiliares ----------

// Devuelve el id del área; si no existe, la crea. (idempotente)
async function asegurarArea(nombre, persona_asignada) {
  const existente = await pool.query("SELECT id FROM areas WHERE nombre = $1 LIMIT 1", [nombre]);
  if (existente.rows.length > 0) return existente.rows[0].id;
  const nueva = await pool.query(
    "INSERT INTO areas (nombre, persona_asignada) VALUES ($1,$2) RETURNING id",
    [nombre, persona_asignada]
  );
  return nueva.rows[0].id;
}

// Crea un usuario si no existe todavía. Devuelve su id. (idempotente)
async function asegurarUsuario({ nombre, apellido, correo, telefono, usuario, password, rol, area_id }) {
  const existente = await pool.query("SELECT id FROM usuarios WHERE usuario = $1 LIMIT 1", [usuario]);
  if (existente.rows.length > 0) {
    console.log(`  = ${usuario} ya existía (se conserva)`);
    return existente.rows[0].id;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const creado = await usuarioModel.crear({
    nombre, apellido, correo, telefono, usuario, passwordHash, rol, area_id,
  });
  console.log(`  + ${usuario} creado (rol: ${rol}${area_id ? ", área: " + area_id : ""})`);
  return creado.id;
}

// Crea una correspondencia de ejemplo si no existe ya una con ese asunto. (idempotente)
async function asegurarCorrespondencia({ tipo, remitente, destinatario, asunto, recibido_por, creado_por }) {
  const existente = await pool.query(
    "SELECT id, folio FROM correspondencia WHERE asunto = $1 LIMIT 1",
    [asunto]
  );
  if (existente.rows.length > 0) {
    console.log(`  = correspondencia "${asunto}" ya existía (folio ${existente.rows[0].folio})`);
    return existente.rows[0];
  }
  const folio = await correspondenciaModel.siguienteFolio(tipo);
  const nueva = await correspondenciaModel.crear({
    folio, tipo, remitente, destinatario, asunto, recibido_por,
    anexos: null, confidencial: false, estado: "registrada", creado_por,
  });
  console.log(`  + correspondencia "${asunto}" creada (folio ${nueva.folio})`);
  return nueva;
}

// ---------- Programa principal (el "ejemplo completo") ----------
async function main() {
  console.log("\n=== Sembrando datos de demostración ===\n");

  // 1) Área de la demo
  console.log("Áreas:");
  const areaRH = await asegurarArea("Recursos Humanos", "Laura García");

  // 2) Los 4 usuarios del guion
  console.log("\nUsuarios:");
  await asegurarUsuario({
    nombre: "Admin", apellido: "General", correo: "admin@agn.gob.mx",
    telefono: "5555555555", usuario: "admin", password: "admin123", rol: "administrador",
  });
  const idAna = await asegurarUsuario({
    nombre: "Ana", apellido: "López", correo: "ana@uc.gob.mx",
    telefono: "5551112222", usuario: "ana_uc", password: "ana123", rol: "personal_uc",
  });
  await asegurarUsuario({
    nombre: "Carlos", apellido: "Ramírez", correo: "carlos@enc.gob.mx",
    telefono: "5553334444", usuario: "carlos_enc", password: "carlos123", rol: "encargado",
  });
  await asegurarUsuario({
    nombre: "Laura", apellido: "García", correo: "laura@rh.gob.mx",
    telefono: "5556667777", usuario: "laura_rh", password: "laura123",
    rol: "personal_uaaa", area_id: areaRH,
  });

  // 3) Correspondencia DIRIGIDA a Recursos Humanos (para que laura_rh la vea)
  console.log("\nCorrespondencia de ejemplo (dirigida a Recursos Humanos):");
  await asegurarCorrespondencia({
    tipo: "entrada", remitente: "SEP", destinatario: "Recursos Humanos",
    asunto: "Invitación a capacitación", recibido_por: "Ana López", creado_por: idAna,
  });
  await asegurarCorrespondencia({
    tipo: "entrada", remitente: "IMSS", destinatario: "Recursos Humanos",
    asunto: "Alta de personal de nuevo ingreso", recibido_por: "Ana López", creado_por: idAna,
  });

  // Resumen de credenciales para la demo
  console.log("\n=== Listo. Credenciales para la demostración ===");
  console.table([
    { usuario: "admin",      contraseña: "admin123",   rol: "Administrador" },
    { usuario: "ana_uc",     contraseña: "ana123",     rol: "Personal de la UC" },
    { usuario: "carlos_enc", contraseña: "carlos123",  rol: "Encargado de correspondencia" },
    { usuario: "laura_rh",   contraseña: "laura123",   rol: "Personal de UA/AA (Recursos Humanos)" },
  ]);
  console.log("");
}

main()
  .catch((e) => { console.error("Error al sembrar:", e.message); process.exitCode = 1; })
  .finally(() => pool.end());
