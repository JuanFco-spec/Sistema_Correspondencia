// Multer: recibe archivos (anexos, acuses escaneados) y los guarda en /uploads
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const carpeta = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(carpeta)) fs.mkdirSync(carpeta, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, carpeta),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const nombre = "archivo_" + Date.now() + "_" + Math.round(Math.random() * 1e4) + ext;
    cb(null, nombre);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
});

module.exports = upload;
