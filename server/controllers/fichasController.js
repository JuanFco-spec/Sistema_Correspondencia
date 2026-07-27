// CONTROLADOR — Ficha de gestion con acuse digital (HU-5)
// El SQL vive en fichaModel y correspondenciaModel.
const fichaModel = require("../models/fichaModel");
const correspondenciaModel = require("../models/correspondenciaModel");

// Crear la ficha ligada a una correspondencia
async function crearFicha(req, res) {
  const { correspondencia_id } = req.body;
  if (!correspondencia_id) {
    return res.status(400).json({ ok: false, error: "Falta la correspondencia" });
  }
  try {
    const corr = await correspondenciaModel.buscarPorId(correspondencia_id);
    if (!corr) return res.status(404).json({ ok: false, error: "Correspondencia no encontrada" });

    const ficha = await fichaModel.crear(correspondencia_id);
    res.status(201).json({ ok: true, data: { ...ficha, folio: corr.folio } });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

// Registrar el acuse: quien recibe, fecha/hora automatica y archivo (Multer)
async function registrarAcuse(req, res) {
  const { acuse_nombre } = req.body;
  const archivo = req.file ? req.file.filename : null;

  if (!acuse_nombre) {
    return res.status(400).json({ ok: false, error: "Falta el nombre de quien recibe" });
  }
  try {
    const ficha = await fichaModel.registrarAcuse(req.params.id, acuse_nombre, archivo);
    if (!ficha) return res.status(404).json({ ok: false, error: "Ficha no encontrada" });

    // Al acusar, la correspondencia queda entregada
    await correspondenciaModel.marcarEntregada(ficha.correspondencia_id);
    res.json({ ok: true, data: ficha });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

async function listarFichas(req, res) {
  try {
    res.json({ ok: true, data: await fichaModel.listar() });
  } catch (e) {
    console.error(e);
    res.status(500).json({ ok: false, error: "Error del servidor" });
  }
}

module.exports = { crearFicha, registrarAcuse, listarFichas };
