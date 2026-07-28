-- ============================================================
-- Sistema de Administración de Correspondencia
-- Esquema de base de datos — Iteración 1 (8 historias)
-- Ejecutar sobre la base: correspondencia
-- ============================================================

-- Historia 1 (HU-16): Usuarios y roles
CREATE TABLE IF NOT EXISTS usuarios (
    id           SERIAL PRIMARY KEY,
    nombre       VARCHAR(20) NOT NULL,
    apellido     VARCHAR(20) NOT NULL,
    correo       VARCHAR(100) UNIQUE NOT NULL,
    telefono     VARCHAR(13),
    usuario      VARCHAR(12) UNIQUE NOT NULL,
    password     VARCHAR(255) NOT NULL,          -- hash bcrypt
    rol          VARCHAR(30) NOT NULL CHECK (rol IN
                 ('administrador','encargado','personal_uc','personal_uaaa')),
    area_id      INT,                            -- HU-23: área asignada (solo para Personal de UA/AA); la FK se agrega abajo
    creado_en    TIMESTAMP DEFAULT NOW()
);

-- Historia 5 (HU-17): Catálogo de áreas / unidades administrativas
CREATE TABLE IF NOT EXISTS areas (
    id               SERIAL PRIMARY KEY,
    nombre           VARCHAR(120) NOT NULL,
    persona_asignada VARCHAR(120),
    activo           BOOLEAN DEFAULT TRUE
);

-- HU-23: enlaza al usuario UA/AA con su área. La llave foránea se agrega aquí
-- (y no dentro de la tabla usuarios) porque la tabla areas se crea después.
-- Se usa un bloque DO para que sea idempotente: no falla si ya existe.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE constraint_name = 'fk_usuarios_area'
  ) THEN
    ALTER TABLE usuarios
      ADD CONSTRAINT fk_usuarios_area FOREIGN KEY (area_id) REFERENCES areas(id);
  END IF;
END $$;

-- Historia 5 (HU-17): Catálogo de destinatarios externos frecuentes
CREATE TABLE IF NOT EXISTS destinatarios (
    id           SERIAL PRIMARY KEY,
    nombre       VARCHAR(120) NOT NULL,
    cargo        VARCHAR(120),
    institucion  VARCHAR(120),
    domicilio    VARCHAR(200)
);

-- Historias 2, 3, 8 (HU-1, HU-2, HU-19): Correspondencia de entrada/salida
CREATE TABLE IF NOT EXISTS correspondencia (
    id            SERIAL PRIMARY KEY,
    folio         VARCHAR(20) UNIQUE NOT NULL,     -- generado automáticamente
    tipo          VARCHAR(10) NOT NULL CHECK (tipo IN ('entrada','salida')),
    remitente     VARCHAR(120),
    destinatario  VARCHAR(120),                    -- área o destinatario
    asunto        VARCHAR(200),
    recibido_por  VARCHAR(120),
    anexos        VARCHAR(255),                     -- ruta del archivo (Multer)
    confidencial  BOOLEAN DEFAULT FALSE,            -- HU-19 (sin abrir)
    estado        VARCHAR(30) DEFAULT 'registrada', -- registrada, entregada, confidencial_sin_abrir
    creado_por    INT REFERENCES usuarios(id),
    fecha_hora    TIMESTAMP DEFAULT NOW()
);

-- Historia 4 (HU-5): Ficha de gestión + acuse digital
CREATE TABLE IF NOT EXISTS fichas_gestion (
    id                 SERIAL PRIMARY KEY,
    correspondencia_id INT REFERENCES correspondencia(id),
    acuse_nombre       VARCHAR(120),   -- quién recibe en la UA/AA
    acuse_fecha_hora   TIMESTAMP,      -- se llena al firmar el acuse
    acuse_archivo      VARCHAR(255),   -- acuse escaneado (Multer)
    acusado            BOOLEAN DEFAULT FALSE
);

-- Historia 7 (HU-21): Rechazos de correspondencia no oficial
CREATE TABLE IF NOT EXISTS rechazos (
    id             SERIAL PRIMARY KEY,
    tipo_pieza     VARCHAR(120),
    motivo         VARCHAR(200),
    entregada_por  VARCHAR(120),
    fecha_hora     TIMESTAMP DEFAULT NOW(),
    registrado_por INT REFERENCES usuarios(id)
);

-- ============================================================
-- Datos de prueba mínimos (opcional pero útil para arrancar)
-- La contraseña real se define al crear usuarios desde la app
-- (con bcrypt). Este INSERT es solo para no dejar la tabla vacía.
-- ============================================================
INSERT INTO areas (nombre, persona_asignada) VALUES
    ('Dirección General', 'Por asignar'),
    ('Unidad de Correspondencia', 'Por asignar'),
    ('Recursos Humanos', 'Laura García')
ON CONFLICT DO NOTHING;

-- ============================================================
-- MIGRACIÓN para bases de datos que YA existían (sin la columna area_id):
-- ejecuta estas dos líneas una sola vez sobre tu base actual.
--   ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS area_id INT;
--   ALTER TABLE usuarios ADD CONSTRAINT fk_usuarios_area
--       FOREIGN KEY (area_id) REFERENCES areas(id);
-- ============================================================
