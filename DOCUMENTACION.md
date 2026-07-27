# Documentación del Sistema de Administración de Correspondencia

Proyecto final — DSD2304 Desarrollo Web con Enfoque Ágil
Alumno: Juan Francisco Mendoza Duran · Grupo 9SB

Este documento explica **qué hace cada parte del programa** y **qué arquitectura y
patrón de diseño** se utilizó, para entender el proyecto y poder defenderlo.

---

## 1. ¿Qué hace el sistema?

Digitaliza la Unidad de Correspondencia: registra documentos de **entrada** y **salida**,
genera **folios únicos** automáticamente, controla **acuses de recibo**, maneja
correspondencia **confidencial**, documenta **rechazos** y permite **consultar** todo por
folio, con **usuarios y roles** que limitan lo que cada quien puede hacer.

---

## 2. Arquitectura: MVC + Repository (3 capas)

El sistema está partido en dos aplicaciones (cliente-servidor) y el backend sigue el patrón
**MVC** con una capa extra de **Repository** para el acceso a datos:

```
  NAVEGADOR                         SERVIDOR (Express)                     BASE DE DATOS
 ┌──────────┐   HTTP/JSON   ┌──────────────────────────────────┐        ┌────────────┐
 │  React   │ ────────────► │ Rutas → Controlador → Modelo(SQL) │ ─────► │ PostgreSQL │
 │ (Vista)  │ ◄──────────── │                                   │ ◄───── │   (datos)  │
 └──────────┘               └──────────────────────────────────┘        └────────────┘
```

| Capa | Carpeta | Responsabilidad |
|------|---------|-----------------|
| **Vista** | `client/` (React) | Lo que ve y usa la persona |
| **Ruteo** | `server/routes/` | Dirige cada URL a su controlador y aplica seguridad |
| **Controlador** | `server/controllers/` | Lógica de negocio (validar, cifrar, decidir) |
| **Modelo (Repository)** | `server/models/` | **Todo el SQL**: guarda y consulta en la base |

---

## 3. Patrón de diseño implementado: Repository (Repositorio)

**Qué es:** separar el acceso a la base de datos en una capa propia (`models/`), de modo que
el controlador **no sabe SQL**; solo le pide al modelo "créame un usuario" o "búscame la
correspondencia", y el modelo se encarga del cómo.

**Por qué se eligió:** completa el patrón MVC y aplica el principio de *separación de
responsabilidades*. Ventaja concreta: si mañana se cambia PostgreSQL por otra base de datos,
solo se modifica la carpeta `models/`, sin tocar los controladores.

**Ejemplo del antes y después:**

```js
// ANTES — el SQL estaba mezclado dentro del controlador
const r = await pool.query("SELECT ... FROM usuarios WHERE usuario = $1", [usuario]);

// DESPUÉS — el controlador solo pide; el modelo hace el SQL
const u = await usuarioModel.buscarPorUsuario(usuario);
```

### Otros patrones presentes en el proyecto
- **Middleware (Cadena de responsabilidad):** `auth.js` y `roles.js` se ejecutan en cadena
  antes de cada controlador para validar token y permisos.
- **Singleton:** la conexión `Pool` de PostgreSQL (`config/db.js`) se crea una sola vez y se
  reutiliza en todo el backend.
- **Service/Gateway (frontend):** `client/src/services/api.js` centraliza todas las llamadas a
  la API; ningún componente usa `fetch` directamente.

---

## 4. ¿Qué hace cada apartado? (Backend — `server/`)

| Carpeta / archivo | Qué hace |
|---|---|
| `index.js` | Arranca el servidor Express, conecta middlewares y registra todas las rutas |
| `config/db.js` | Crea la conexión única a PostgreSQL (patrón Singleton) |
| `config/mailer.js` | Configura Nodemailer para el correo de alta de usuario (HU-16) |
| `routes/` | Define las URL de la API (`/api/...`) y a qué controlador va cada una |
| `controllers/` | Lógica de negocio: valida datos, cifra contraseñas, firma tokens, decide respuestas |
| `models/` | **Capa Repository:** todo el SQL (consultas e inserciones) a cada tabla |
| `middlewares/auth.js` | Verifica el token JWT en las rutas protegidas |
| `middlewares/roles.js` | Permite el acceso solo a los roles autorizados |
| `middlewares/upload.js` | Recibe archivos con Multer (anexos y acuses) y los guarda en `uploads/` |
| `uploads/` | Carpeta donde quedan los archivos subidos |
| `.env` | Datos secretos: contraseña de la base, clave JWT (no se sube a GitHub) |

### Detalle de la capa Modelo (Repository)
| Archivo | Tabla | Historias |
|---|---|---|
| `usuarioModel.js` | usuarios | HU-16 |
| `correspondenciaModel.js` | correspondencia | HU-1, HU-2, HU-18, HU-19 |
| `catalogoModel.js` | areas, destinatarios | HU-17 |
| `fichaModel.js` | fichas_gestion | HU-5 |
| `rechazoModel.js` | rechazos | HU-21 |

---

## 5. ¿Qué hace cada apartado? (Frontend — `client/`)

| Carpeta / archivo | Qué hace |
|---|---|
| `index.html` | Página base; carga Bootstrap y la app de React |
| `src/main.jsx` | Punto de arranque de React y del enrutador (React Router) |
| `src/App.jsx` | Define todas las rutas/pantallas y qué rol puede entrar a cada una |
| `src/styles/glass.css` | Estilo **glassmorphism** (vidrio esmerilado) de toda la app |
| `src/services/api.js` | Cliente de la API: agrega el token a cada petición (patrón Gateway) |
| `src/components/` | Piezas reutilizables: Navbar, GlassCard, Layout, ProtectedRoute |
| `src/pages/` | Una pantalla por historia de usuario (ver tabla abajo) |

### Pantallas (`src/pages/`)
| Pantalla | Historia | Qué permite hacer |
|---|---|---|
| `Login.jsx` | HU-16 | Iniciar sesión |
| `Usuarios.jsx` | HU-16 | Alta y listado de usuarios (solo Administrador) |
| `Inicio.jsx` | — | Panel de inicio con contadores y accesos rápidos |
| `RegistroEntrada.jsx` | HU-1 | Registrar correspondencia de entrada con folio |
| `RegistroSalida.jsx` | HU-2 | Registrar correspondencia de salida |
| `RegistroConfidencial.jsx` | HU-19 | Registrar sobre confidencial sin contenido |
| `Fichas.jsx` | HU-5 | Generar ficha de gestión y firmar acuse |
| `Rechazos.jsx` | HU-21 | Documentar rechazo de correspondencia no oficial |
| `Buscar.jsx` | HU-18 | Buscar/consultar correspondencia con filtros |
| `Catalogos.jsx` | HU-17 | Administrar áreas y destinatarios (solo Administrador) |

---

## 6. Roles y permisos (HU-16)

| Nivel | Rol | Puede |
|---|---|---|
| 1 | Administrador | Todo: usuarios, catálogos y consulta total |
| 2 | Encargado de correspondencia | Registrar, consultar todo, fichas, rechazos |
| 3 | Personal de la UC | Registrar entrada/salida, fichas, rechazos, búsqueda |
| 4 | Personal de UA/AA | Solo consultar **su propia** correspondencia |

La restricción se aplica en dos lugares: en el **frontend** (`ProtectedRoute` y el menú por
rol) y en el **backend** (`middlewares/roles.js`), para que sea segura de verdad.

---

## 7. Flujo de una petición (ejemplo: registrar entrada)

1. El usuario llena el formulario en `RegistroEntrada.jsx` (Vista) y da Guardar.
2. `services/api.js` envía `POST /api/correspondencia/entrada` con el token JWT.
3. `middlewares/auth.js` valida el token; `roles.js` valida que el rol pueda registrar.
4. `correspondenciaController.js` (Controlador) valida los campos.
5. `correspondenciaModel.js` (Modelo) genera el folio y hace el `INSERT` en PostgreSQL.
6. La respuesta con el folio regresa hasta la pantalla, que lo muestra al usuario.
