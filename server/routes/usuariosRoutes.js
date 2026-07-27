const express = require("express");
const router = express.Router();
const { crearUsuario, listarUsuarios } = require("../controllers/usuariosController");
const { verificarToken } = require("../middlewares/auth");
const { permitirRoles } = require("../middlewares/roles");

// Solo el administrador gestiona usuarios (HU-16)
// POST /api/usuarios
router.post("/", verificarToken, permitirRoles("administrador"), crearUsuario);
// GET /api/usuarios
router.get("/", verificarToken, permitirRoles("administrador"), listarUsuarios);

module.exports = router;
