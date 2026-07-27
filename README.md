# Sistema de Administración de Correspondencia

Proyecto final — DSD2304 Desarrollo Web con Enfoque Ágil
Alumno: Juan Francisco Mendoza Duran · Grupo 9SB

Stack: **React (Vite) + Express + PostgreSQL**, estilo **glassmorphism**.

## Requisitos previos (ya instalados)
- Node.js 20+ y npm
- PostgreSQL 17 corriendo en `localhost:5432`
- Base de datos `Correspondencia` con las tablas creadas (`database/schema.sql`)

## Cómo levantar el proyecto

Necesitas **dos terminales** abiertas.

### Terminal 1 — Backend (API en el puerto 4000)
```bash
cd server
npm install       # solo la primera vez
npm run dev
```

### Terminal 2 — Frontend (web en el puerto 5173)
```bash
cd client
npm install       # solo la primera vez
npm run dev
```

Luego abre en el navegador: **http://localhost:5173**

## Usuario de arranque
- Usuario: `admin`
- Contraseña: `admin123`
- Rol: Administrador

## Historias de usuario implementadas (8)
| # | Historia | Pantalla |
|---|---|---|
| HU-16 | Usuarios y roles + login | /usuarios, /login |
| HU-1 | Correspondencia de entrada | /entrada |
| HU-2 | Correspondencia de salida | /salida |
| HU-19 | Sobres confidenciales | /confidencial |
| HU-5 | Ficha de gestión + acuse | /fichas |
| HU-17 | Catálogos áreas/destinatarios | /catalogos |
| HU-18 | Búsqueda por folio | /buscar |
| HU-21 | Rechazo documentado | /rechazos |

## Estructura
```
Proyecto_Final/
├── database/schema.sql      Tablas de PostgreSQL
├── server/                  Backend Express + pg (API REST)
│   ├── config/  controllers/  middlewares/  routes/  uploads/
│   └── index.js  .env
└── client/                  Frontend React + Vite (glassmorphism)
    └── src/  components/  pages/  services/  styles/
```

## Notas
- El `.env` del backend guarda la contraseña de PostgreSQL. No se sube a GitHub.
- El correo (Nodemailer) es opcional; si no se configura en `.env`, el sistema
  crea el usuario igual sin enviar correo.
