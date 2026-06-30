CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  rol TEXT NOT NULL DEFAULT 'aspirante',
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS administradores (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER,
  nombre TEXT NOT NULL,
  email TEXT NOT NULL,
  nivel TEXT NOT NULL DEFAULT 'global',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS directores (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  email TEXT,
  telefono TEXT,
  club TEXT,
  provincia TEXT,
  ciudad TEXT,
  cinta TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS aspirantes (
  id SERIAL PRIMARY KEY,
  foto TEXT,
  nombre_completo TEXT NOT NULL,
  cedula TEXT NOT NULL UNIQUE,
  fecha_nacimiento DATE,
  edad INTEGER,
  sexo TEXT,
  email TEXT,
  telefono TEXT,
  direccion TEXT,
  provincia TEXT,
  ciudad TEXT,
  colegio TEXT,
  curso TEXT,
  club_dojo TEXT,
  director_responsable TEXT,
  estilo_combate TEXT,
  cinta_actual TEXT,
  estado TEXT NOT NULL DEFAULT 'Activo',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS inscripciones (
  id SERIAL PRIMARY KEY,
  aspirante_id INTEGER,
  tipo TEXT NOT NULL DEFAULT 'examen',
  estado TEXT NOT NULL DEFAULT 'Pendiente',
  observaciones TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS eventos (
  id SERIAL PRIMARY KEY,
  tipo TEXT NOT NULL,
  titulo TEXT NOT NULL,
  fecha DATE NOT NULL,
  hora TEXT,
  lugar TEXT,
  ciudad TEXT,
  cinta TEXT,
  director TEXT,
  categoria TEXT,
  kumite BOOLEAN NOT NULL DEFAULT FALSE,
  kata BOOLEAN NOT NULL DEFAULT FALSE,
  recordatorio TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS calendario (
  id SERIAL PRIMARY KEY,
  evento_id INTEGER,
  vista TEXT NOT NULL DEFAULT 'mes',
  notas TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS competencias (
  id SERIAL PRIMARY KEY,
  evento_id INTEGER,
  ciudad TEXT,
  categoria TEXT,
  kumite BOOLEAN NOT NULL DEFAULT FALSE,
  kata BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pagos (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  concepto TEXT NOT NULL,
  valor NUMERIC(10,2) NOT NULL,
  metodo TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'Pendiente',
  comprobante TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS certificados (
  id SERIAL PRIMARY KEY,
  aspirante_id INTEGER,
  nombre_completo TEXT NOT NULL,
  numero TEXT NOT NULL UNIQUE,
  cinta_obtenida TEXT NOT NULL,
  fecha DATE NOT NULL,
  director TEXT NOT NULL,
  qr TEXT,
  sello_digital TEXT,
  pdf_key TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS documentos (
  id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL,
  autor TEXT,
  tamano INTEGER NOT NULL DEFAULT 0,
  blob_key TEXT,
  fecha DATE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS ranking (
  id SERIAL PRIMARY KEY,
  posicion INTEGER NOT NULL,
  foto TEXT,
  nombre TEXT NOT NULL,
  pais TEXT NOT NULL,
  club TEXT,
  categoria TEXT,
  estilo TEXT,
  cinta TEXT,
  puntos INTEGER NOT NULL DEFAULT 0,
  oro INTEGER NOT NULL DEFAULT 0,
  plata INTEGER NOT NULL DEFAULT 0,
  bronce INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS noticias (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  resumen TEXT,
  contenido TEXT,
  autor TEXT,
  estado TEXT NOT NULL DEFAULT 'Borrador',
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
