// CONTROLADOR — Catalogos: areas y destinatarios (HU-17)
// El SQL vive en catalogoModel.
const { areas, destinatarios } = require("../models/catalogoModel");

// ---------- AREAS ----------
async function listarAreas(req, res) {
  try {
    res.json({ ok: true, data: await areas.listar() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function crearArea(req, res) {
  if (!req.body.nombre) return res.status(400).json({ ok: false, error: "Falta el nombre del area" });
  try {
    res.status(201).json({ ok: true, data: await areas.crear(req.body) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function actualizarArea(req, res) {
  try {
    const area = await areas.actualizar(req.params.id, req.body);
    if (!area) return res.status(404).json({ ok: false, error: "Area no encontrada" });
    res.json({ ok: true, data: area });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function eliminarArea(req, res) {
  try {
    await areas.eliminar(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

// ---------- DESTINATARIOS ----------
async function listarDestinatarios(req, res) {
  try {
    res.json({ ok: true, data: await destinatarios.listar() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function crearDestinatario(req, res) {
  if (!req.body.nombre) return res.status(400).json({ ok: false, error: "Falta el nombre" });
  try {
    res.status(201).json({ ok: true, data: await destinatarios.crear(req.body) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function actualizarDestinatario(req, res) {
  try {
    const d = await destinatarios.actualizar(req.params.id, req.body);
    if (!d) return res.status(404).json({ ok: false, error: "No encontrado" });
    res.json({ ok: true, data: d });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function eliminarDestinatario(req, res) {
  try {
    await destinatarios.eliminar(req.params.id);
    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = {
  listarAreas, crearArea, actualizarArea, eliminarArea,
  listarDestinatarios, crearDestinatario, actualizarDestinatario, eliminarDestinatario,
};
