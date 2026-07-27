const express = require("express");
const router = express.Router();
const { crearFicha, registrarAcuse, listarFichas } = require("../controllers/fichasController");
const { verificarToken } = require("../middlewares/auth");
const { permitirRoles } = require("../middlewares/roles");
const upload = require("../middlewares/upload");

const ROLES = ["administrador", "encargado", "personal_uc"];

// HU-5
router.get("/", verificarToken, listarFichas);
router.post("/", verificarToken, permitirRoles(...ROLES), crearFicha);
router.put("/:id/acuse", verificarToken, upload.single("acuse"), registrarAcuse);

module.exports = router;
