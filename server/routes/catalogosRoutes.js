const express = require("express");
const router = express.Router();
const c = require("../controllers/catalogosController");
const { verificarToken } = require("../middlewares/auth");
const { permitirRoles } = require("../middlewares/roles");

// Consultar catalogos: cualquier usuario autenticado (para autocompletar formularios)
// Administrar (crear/editar/borrar): solo administrador (HU-17)
const soloAdmin = [verificarToken, permitirRoles("administrador")];

// Areas
router.get("/areas", verificarToken, c.listarAreas);
router.post("/areas", ...soloAdmin, c.crearArea);
router.put("/areas/:id", ...soloAdmin, c.actualizarArea);
router.delete("/areas/:id", ...soloAdmin, c.eliminarArea);

// Destinatarios
router.get("/destinatarios", verificarToken, c.listarDestinatarios);
router.post("/destinatarios", ...soloAdmin, c.crearDestinatario);
router.put("/destinatarios/:id", ...soloAdmin, c.actualizarDestinatario);
router.delete("/destinatarios/:id", ...soloAdmin, c.eliminarDestinatario);

module.exports = router;
