// Nodemailer para el correo de confirmacion (HU-16).
// Si no hay configuracion de correo en .env, se omite el envio sin romper nada.
const nodemailer = require("nodemailer");
require("dotenv").config();

let transporter = null;

if (process.env.MAIL_HOST && process.env.MAIL_USER) {
  transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: Number(process.env.MAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS,
    },
  });
}

async function enviarCorreo(destino, asunto, texto) {
  if (!transporter) {
    console.log("(Correo omitido — no hay MAIL_HOST configurado en .env)");
    return { enviado: false };
  }
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to: destino,
    subject: asunto,
    text: texto,
  });
  return { enviado: true };
}

module.exports = { enviarCorreo };
