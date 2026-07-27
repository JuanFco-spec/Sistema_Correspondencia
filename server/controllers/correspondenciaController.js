// CONTROLADOR — Correspondencia (HU-1, HU-2, HU-18, HU-19)
// La generación de folio y el SQL viven en correspondenciaModel.
const model = require("../models/correspondenciaModel");

// HU-1: Registrar correspondencia de entrada
async function registrarEntrada(req, res) {
  const { remitente, destinatario, asunto, recibido_por } = req.body;
  const anexos = req.file ? req.file.filename : null;

  if (!remitente || !destinatario || !asunto) {
    return res.status(400).json({ ok: false, error: "Faltan remitente, destinatario o asunto" });
  }

  try {
    const folio = await model.siguienteFolio("entrada");
    const nuevo = await model.crear({
      folio, tipo: "entrada", remitente, destinatario, asunto, recibido_por,
      anexos, confidencial: false, estado: "registrada", creado_por: req.usuario.id,
    });
    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

// HU-2: Registrar correspondencia de salida
async function registrarSalida(req, res) {
  const { remitente, destinatario, asunto, recibido_por } = req.body;
  const anexos = req.file ? req.file.filename : null;

  if (!destinatario || !asunto) {
    return res.status(400).json({ ok: false, error: "Faltan destinatario o asunto" });
  }

  try {
    const folio = await model.siguienteFolio("salida");
    const nuevo = await model.crear({
      folio, tipo: "salida", remitente, destinatario, asunto, recibido_por,
      anexos, confidencial: false, estado: "registrada", creado_por: req.usuario.id,
    });
    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

// HU-19: Registrar correspondencia confidencial (sin contenido)
async function registrarConfidencial(req, res) {
  const { remitente, destinatario, recibido_por } = req.body;

  if (!remitente || !destinatario) {
    return res.status(400).json({ ok: false, error: "Faltan remitente o destinatario" });
  }

  try {
    const folio = await model.siguienteFolio("entrada");
    const nuevo = await model.crear({
      folio, tipo: "entrada", remitente, destinatario,
      asunto: "(Confidencial - sin abrir)", recibido_por,
      anexos: null, confidencial: true, estado: "confidencial_sin_abrir",
      creado_por: req.usuario.id,
    });
    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

// HU-18: Buscar / consultar correspondencia con filtros
async function buscar(req, res) {
  try {
    const resultados = await model.buscar(req.query, req.usuario);
    res.json({ ok: true, data: resultados });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = { registrarEntrada, registrarSalida, registrarConfidencial, buscar };
