import { boolean, date, integer, jsonb, numeric, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
};

export const usuarios = pgTable("usuarios", {
  id: serial().primaryKey(),
  nombre: text("nombre").notNull(),
  email: text("email").notNull().unique(),
  rol: text("rol").notNull().default("aspirante"),
  activo: boolean("activo").notNull().default(true),
  ...timestamps
});

export const administradores = pgTable("administradores", {
  id: serial().primaryKey(),
  usuarioId: integer("usuario_id"),
  nombre: text("nombre").notNull(),
  email: text("email").notNull(),
  nivel: text("nivel").notNull().default("global"),
  ...timestamps
});

export const directores = pgTable("directores", {
  id: serial().primaryKey(),
  nombre: text("nombre").notNull(),
  email: text("email"),
  telefono: text("telefono"),
  club: text("club"),
  provincia: text("provincia"),
  ciudad: text("ciudad"),
  cinta: text("cinta"),
  ...timestamps
});

export const aspirantes = pgTable("aspirantes", {
  id: serial().primaryKey(),
  foto: text("foto"),
  nombreCompleto: text("nombre_completo").notNull(),
  cedula: text("cedula").notNull().unique(),
  fechaNacimiento: date("fecha_nacimiento"),
  edad: integer("edad"),
  sexo: text("sexo"),
  email: text("email"),
  telefono: text("telefono"),
  direccion: text("direccion"),
  provincia: text("provincia"),
  ciudad: text("ciudad"),
  colegio: text("colegio"),
  curso: text("curso"),
  clubDojo: text("club_dojo"),
  directorResponsable: text("director_responsable"),
  estiloCombate: text("estilo_combate"),
  cintaActual: text("cinta_actual"),
  estado: text("estado").notNull().default("Activo"),
  ...timestamps
});

export const inscripciones = pgTable("inscripciones", {
  id: serial().primaryKey(),
  aspiranteId: integer("aspirante_id"),
  tipo: text("tipo").notNull().default("examen"),
  estado: text("estado").notNull().default("Pendiente"),
  observaciones: text("observaciones"),
  ...timestamps
});

export const eventos = pgTable("eventos", {
  id: serial().primaryKey(),
  tipo: text("tipo").notNull(),
  titulo: text("titulo").notNull(),
  fecha: date("fecha").notNull(),
  hora: text("hora"),
  lugar: text("lugar"),
  ciudad: text("ciudad"),
  cinta: text("cinta"),
  director: text("director"),
  categoria: text("categoria"),
  kumite: boolean("kumite").notNull().default(false),
  kata: boolean("kata").notNull().default(false),
  recordatorio: text("recordatorio"),
  ...timestamps
});

export const calendario = pgTable("calendario", {
  id: serial().primaryKey(),
  eventoId: integer("evento_id"),
  vista: text("vista").notNull().default("mes"),
  notas: text("notas"),
  ...timestamps
});

export const competencias = pgTable("competencias", {
  id: serial().primaryKey(),
  eventoId: integer("evento_id"),
  ciudad: text("ciudad"),
  categoria: text("categoria"),
  kumite: boolean("kumite").notNull().default(false),
  kata: boolean("kata").notNull().default(false),
  ...timestamps
});

export const pagos = pgTable("pagos", {
  id: serial().primaryKey(),
  nombre: text("nombre").notNull(),
  concepto: text("concepto").notNull(),
  valor: numeric("valor", { precision: 10, scale: 2 }).notNull(),
  metodo: text("metodo").notNull(),
  estado: text("estado").notNull().default("Pendiente"),
  comprobante: text("comprobante"),
  ...timestamps
});

export const certificados = pgTable("certificados", {
  id: serial().primaryKey(),
  aspiranteId: integer("aspirante_id"),
  nombreCompleto: text("nombre_completo").notNull(),
  numero: text("numero").notNull().unique(),
  cintaObtenida: text("cinta_obtenida").notNull(),
  fecha: date("fecha").notNull(),
  director: text("director").notNull(),
  qr: text("qr"),
  selloDigital: text("sello_digital"),
  pdfKey: text("pdf_key"),
  ...timestamps
});

export const documentos = pgTable("documentos", {
  id: serial().primaryKey(),
  nombre: text("nombre").notNull(),
  tipo: text("tipo").notNull(),
  autor: text("autor"),
  tamano: integer("tamano").notNull().default(0),
  blobKey: text("blob_key"),
  fecha: date("fecha").notNull(),
  ...timestamps
});

export const ranking = pgTable("ranking", {
  id: serial().primaryKey(),
  posicion: integer("posicion").notNull(),
  foto: text("foto"),
  nombre: text("nombre").notNull(),
  pais: text("pais").notNull(),
  club: text("club"),
  categoria: text("categoria"),
  estilo: text("estilo"),
  cinta: text("cinta"),
  puntos: integer("puntos").notNull().default(0),
  oro: integer("oro").notNull().default(0),
  plata: integer("plata").notNull().default(0),
  bronce: integer("bronce").notNull().default(0),
  ...timestamps
});

export const noticias = pgTable("noticias", {
  id: serial().primaryKey(),
  titulo: text("titulo").notNull(),
  resumen: text("resumen"),
  contenido: text("contenido"),
  autor: text("autor"),
  estado: text("estado").notNull().default("Borrador"),
  metadata: jsonb("metadata"),
  ...timestamps
});
