// Permite el acceso solo a los roles indicados.
// Uso: router.post("/", verificarToken, permitirRoles("administrador"), controlador)
function permitirRoles(...rolesPermitidos) {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ ok: false, error: "No autenticado" });
    }
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res
        .status(403)
        .json({ ok: false, error: "No tienes permiso para esta accion" });
    }
    next();
  };
}

module.exports = { permitirRoles };
