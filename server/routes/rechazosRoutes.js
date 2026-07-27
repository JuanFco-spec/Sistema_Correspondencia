const express = require("express");
const router = express.Router();
const { crearRechazo, listarRechazos } = require("../controllers/rechazosController");
const { verificarToken } = require("../middlewares/auth");
const { permitirRoles } = require("../middlewares/roles");

const ROLES = ["administrador", "encargado", "personal_uc"];

// HU-21
router.get("/", verificarToken, listarRechazos);
router.post("/", verificarToken, permitirRoles(...ROLES), crearRechazo);

module.exports = router;
