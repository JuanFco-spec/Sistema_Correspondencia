// CONTROLADOR — Rechazo documentado (HU-21)
// El SQL vive en rechazoModel.
const rechazoModel = require("../models/rechazoModel");

async function crearRechazo(req, res) {
  const { tipo_pieza, motivo, entregada_por } = req.body;
  if (!tipo_pieza || !motivo) {
    return res.status(400).json({ ok: false, error: "Faltan tipo de pieza o motivo" });
  }
  try {
    const nuevo = await rechazoModel.crear({
      tipo_pieza, motivo, entregada_por, registrado_por: req.usuario.id,
    });
    res.status(201).json({ ok: true, data: nuevo });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function listarRechazos(req, res) {
  try {
    res.json({ ok: true, data: await rechazoModel.listar() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = { crearRechazo, listarRechazos };
