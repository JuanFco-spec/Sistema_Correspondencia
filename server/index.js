// Servidor principal — Sistema de Administracion de Correspondencia
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");
require("dotenv").config();
require("./config/db"); // abre la conexion a PostgreSQL

const app = express();

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json());

// Archivos subidos (anexos, acuses) accesibles por URL
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Ruta de prueba
app.get("/api/ping", (req, res) => {
  res.json({ ok: true, mensaje: "API de Correspondencia funcionando" });
});

// Rutas de la Historia 1 (HU-16)
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/usuarios", require("./routes/usuariosRoutes"));

// Rutas de correspondencia (HU-1, HU-2, HU-18, HU-19)
app.use("/api/correspondencia", require("./routes/correspondenciaRoutes"));

// Catalogos (HU-17), Fichas de gestion (HU-5), Rechazos (HU-21)
app.use("/api/catalogos", require("./routes/catalogosRoutes"));
app.use("/api/fichas", require("./routes/fichasRoutes"));
app.use("/api/rechazos", require("./routes/rechazosRoutes"));

// Manejo Global de Errores
app.use((err, req, res, next) => {
  console.error("Error inesperado en el servidor:", err);
  res.status(500).json({ ok: false, error: "Ocurrió un error interno en el servidor." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✓ Servidor escuchando en http://localhost:${PORT}`);
});
