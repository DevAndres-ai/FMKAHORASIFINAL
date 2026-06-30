import { getDatabase } from "@netlify/database";
import { getStore } from "@netlify/blobs";

const TABLES = new Set([
  "usuarios",
  "administradores",
  "directores",
  "aspirantes",
  "inscripciones",
  "eventos",
  "calendario",
  "competencias",
  "pagos",
  "certificados",
  "documentos",
  "ranking",
  "noticias"
]);

const DOCUMENT_TYPES = new Set(["Certificados", "Reglamentos", "Convocatorias", "Resultados", "Actas"]);

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });

const bad = (message, status = 400) => json({ error: message }, status);

const toSnake = (value) => value.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

const normalizeRecord = (record = {}) =>
  Object.fromEntries(
    Object.entries(record)
      .filter(([, value]) => value !== undefined)
      .map(([key, value]) => [toSnake(key), value])
  );

const whereClause = (search) => {
  if (!search) return "";
  const safe = String(search).replace(/'/g, "''");
  return ` WHERE lower(row_to_json(t)::text) LIKE lower('%${safe}%')`;
};

const listRecords = async (db, table, url) => {
  const page = Math.max(Number(url.searchParams.get("page") || 1), 1);
  const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || 10), 1), 100);
  const offset = (page - 1) * limit;
  const search = url.searchParams.get("search") || "";
  const order = table === "ranking" ? "puntos DESC, posicion ASC" : "created_at DESC, id DESC";
  const rows = await db.sql(`SELECT * FROM ${table} t${whereClause(search)} ORDER BY ${order} LIMIT ${limit} OFFSET ${offset}`);
  const count = await db.sql(`SELECT COUNT(*)::int AS total FROM ${table} t${whereClause(search)}`);
  return json({ data: rows, total: count[0]?.total || rows.length, page, limit });
};

const createRecord = async (db, table, payload) => {
  const record = normalizeRecord(payload);
  const keys = Object.keys(record);
  if (!keys.length) return bad("No hay datos para guardar.");
  const columns = keys.join(", ");
  const placeholders = keys.map((_, index) => `$${index + 1}`).join(", ");
  const values = keys.map((key) => record[key]);
  const rows = await db.sql(`INSERT INTO ${table} (${columns}) VALUES (${placeholders}) RETURNING *`, values);
  return json(rows[0], 201);
};

const updateRecord = async (db, table, id, payload) => {
  const record = normalizeRecord(payload);
  delete record.id;
  const keys = Object.keys(record);
  if (!keys.length) return bad("No hay datos para actualizar.");
  const set = keys.map((key, index) => `${key} = $${index + 1}`).join(", ");
  const values = keys.map((key) => record[key]);
  const rows = await db.sql(`UPDATE ${table} SET ${set}, updated_at = NOW() WHERE id = $${keys.length + 1} RETURNING *`, [...values, id]);
  return json(rows[0] || null);
};

const deleteRecord = async (db, table, id) => {
  await db.sql(`DELETE FROM ${table} WHERE id = $1`, [id]);
  return json({ ok: true });
};

const uploadDocument = async (request) => {
  const form = await request.formData();
  const file = form.get("file");
  const tipo = String(form.get("tipo") || "");
  const autor = String(form.get("autor") || "FMK");
  if (!file || typeof file === "string") return bad("El PDF es obligatorio.");
  if (file.type !== "application/pdf") return bad("Solo se permiten archivos PDF.");
  if (!DOCUMENT_TYPES.has(tipo)) return bad("Tipo de documento invalido.");

  const key = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "-")}`;
  const store = getStore("fmk-documentos");
  await store.set(key, await file.arrayBuffer(), { metadata: { contentType: "application/pdf" } });

  const db = getDatabase();
  const rows = await db.sql(
    "INSERT INTO documentos (nombre, tipo, autor, tamano, blob_key, fecha) VALUES ($1, $2, $3, $4, $5, CURRENT_DATE) RETURNING *",
    [file.name, tipo, autor, file.size, key]
  );
  return json(rows[0], 201);
};

const downloadDocument = async (url) => {
  const key = url.searchParams.get("key");
  if (!key) return bad("Falta el documento.");
  const file = await getStore("fmk-documentos").get(key, { type: "arrayBuffer" });
  if (!file) return bad("Documento no encontrado.", 404);
  return new Response(file, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `inline; filename="${key}"`
    }
  });
};

export default async (request) => {
  const url = new URL(request.url);
  const parts = url.pathname.split("/").filter(Boolean);
  const resource = parts.at(-1);

  try {
    if (resource === "upload-document" && request.method === "POST") return uploadDocument(request);
    if (resource === "document" && request.method === "GET") return downloadDocument(url);

    const table = url.searchParams.get("table") || resource;
    if (!TABLES.has(table)) return bad("Recurso no permitido.", 404);
    const db = getDatabase();

    if (request.method === "GET") return listRecords(db, table, url);
    if (request.method === "POST") return createRecord(db, table, await request.json());
    if (request.method === "PUT") return updateRecord(db, table, url.searchParams.get("id"), await request.json());
    if (request.method === "DELETE") return deleteRecord(db, table, url.searchParams.get("id"));
    return bad("Metodo no permitido.", 405);
  } catch (error) {
    return bad(error instanceof Error ? error.message : "Error interno.", 500);
  }
};

export const config = {
  path: ["/api/fmk/:resource", "/api/fmk"]
};
