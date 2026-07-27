const express = require("express");
const router = express.Router();
const {
  registrarEntrada,
  registrarSalida,
  registrarConfidencial,
  buscar,
} = require("../controllers/correspondenciaController");
const { verificarToken } = require("../middlewares/auth");
const { permitirRoles } = require("../middlewares/roles");
const upload = require("../middlewares/upload");

// Registro: Personal de la UC (y encargado/admin pueden tambien)
const ROLES_REGISTRO = ["administrador", "encargado", "personal_uc"];

// HU-1: POST /api/correspondencia/entrada  (con anexo opcional)
router.post("/entrada", verificarToken, permitirRoles(...ROLES_REGISTRO), upload.single("anexo"), registrarEntrada);

// HU-2: POST /api/correspondencia/salida
router.post("/salida", verificarToken, permitirRoles(...ROLES_REGISTRO), upload.single("anexo"), registrarSalida);

// HU-19: POST /api/correspondencia/confidencial
router.post("/confidencial", verificarToken, permitirRoles(...ROLES_REGISTRO), registrarConfidencial);

// HU-18: GET /api/correspondencia  (todos los roles autenticados; UA/AA ve solo lo suyo)
router.get("/", verificarToken, buscar);

module.exports = router;
