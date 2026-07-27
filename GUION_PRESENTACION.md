# Guion de Presentación: Sistema de Administración de Correspondencia

Este documento contiene el paso a paso recomendado para presentar el proyecto al profesor, destacando tanto la funcionalidad (frontend) como la arquitectura y calidad del código (backend).

---

## Preparativos antes de la revisión
1. Asegúrate de tener **dos terminales abiertas**: una corriendo el frontend (`npm run dev` en la carpeta `client`) y otra el backend (`npm run dev` en la carpeta `server`).
2. Ten abierto en tu editor de código la carpeta `server/` (especialmente `controllers` y `models`) para mostrar la arquitectura.
3. Abre el navegador en `http://localhost:5173`.

---

## Paso 1: Introducción (El "Qué" y el "Cómo")

**🗣️ Lo que debes decir:**
> "Este es el Sistema de Administración de Correspondencia. Su objetivo principal es digitalizar la recepción y envío de documentos en la institución, generando folios automáticos y controlando qué puede ver y hacer cada usuario.
>
> A nivel técnico, está construido usando **React y Vite** para el Frontend (con un diseño Glassmorphism), **Node.js con Express** para el Backend y **PostgreSQL** como base de datos relacional. Además, el backend sigue una arquitectura **MVC** enriquecida con el **Patrón de Diseño Repository**."

---

## Paso 2: Seguridad, Roles y Login (HU-16)

💻 **Acción:** Muestra la pantalla de `/login` e inicia sesión con el usuario `admin` y contraseña `admin123`.

**🗣️ Lo que debes decir:**
> "El sistema implementa seguridad mediante **Tokens JWT (JSON Web Tokens)**. Existen 4 roles de usuario (Administrador, Encargado, Personal UC y Personal UA).
>
> La validación de roles se hace en dos capas: en el frontend ocultando menús a los que no tienen acceso, y en el backend mediante **middlewares** (`middlewares/roles.js`) que bloquean cualquier petición no autorizada."

---

## Paso 3: Registro de Correspondencia (HU-1, HU-2 y HU-19)

💻 **Acción:** Ve al menú **"Entrada"** (`/entrada`) o **"Salida"** (`/salida`). Llena el formulario rápidamente y presiona Guardar.

**🗣️ Lo que debes decir:**
> "Aquí es donde los usuarios registran los documentos. Al procesar el guardado, el backend se encarga de generar automáticamente un **folio único e irrepetible** que se le muestra al usuario.
>
> También implementé una historia de usuario específica para **'Sobres Confidenciales'**, donde el sistema permite registrar la llegada del sobre sin comprometer ni revelar su contenido."

---

## Paso 4: Fichas de Gestión y Rechazos (HU-5 y HU-21)

💻 **Acción:** Navega rápidamente a las secciones de **"Fichas"** (`/fichas`) y luego a **"Rechazos"** (`/rechazos`).

**🗣️ Lo que debes decir:**
> "El sistema también cubre el flujo de trabajo interno. Permite generar 'Fichas de Gestión' y acuses de recibo. Por otro lado, si llega paquetería o correspondencia que no es oficial, desarrollé un módulo de **Rechazos** para documentar por qué no se aceptó el documento."

---

## Paso 5: Búsqueda y Catálogos (HU-18 y HU-17)

💻 **Acción:** Ve a la pantalla **"Buscar"** (`/buscar`) y haz una búsqueda con el folio generado en el Paso 3.

**🗣️ Lo que debes decir:**
> "Desarrollé un buscador con filtros avanzados para localizar cualquier documento rápidamente.
>
> Además, como en este momento estoy con la cuenta de Administrador, tengo acceso a la sección de **Catálogos** (`/catalogos`). Desde aquí el sistema permite administrar las Áreas y Destinatarios de forma dinámica sin necesidad de que un programador tenga que tocar la base de datos."

---

## Paso 6: Demostración de Código y Patrones de Diseño (Recomendado)

💻 **Acción:** Abre tu editor de código (VS Code o similar) y expande las carpetas `server/controllers` y `server/models`.

**🗣️ Lo que debes decir:**
> "Quiero mostrarle brevemente cómo estructuré el backend. Para mantener el código limpio y escalable, apliqué el **Patrón de Diseño Repository**.
>
> Si observa los archivos en la carpeta `controllers`, verá que solo contienen lógica de negocio y validaciones; **no hay ninguna consulta SQL ahí**. Todo el código SQL está aislado y encapsulado dentro de la carpeta `models`.
>
> La gran ventaja de esto es que si en un futuro la institución decide migrar de PostgreSQL a otra base de datos como MySQL o SQL Server, solo tendríamos que modificar la carpeta `models`, y el resto del sistema (rutas, controladores, frontend) seguiría funcionando intacto."
