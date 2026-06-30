const STORE_KEY = "fmk-platform-data";
const API = "/api/fmk";
const today = new Date().toISOString().slice(0, 10);

const navItems = [
  "Dashboard",
  "Inicio",
  "Inscripciones",
  "Aspirantes",
  "Directores",
  "Eventos",
  "Calendario",
  "Examenes",
  "Competencias",
  "Pagos",
  "Certificados",
  "Documentos",
  "Ranking Mundial",
  "Reportes",
  "Configuracion",
  "Cerrar Sesion"
];

const concepts = {
  "Inscripcion Examen Amarillo": 15,
  "Inscripcion Examen Naranja": 15,
  "Inscripcion Examen Verde": 15,
  "Inscripcion Examen Azul": 15,
  "Inscripcion Marron": 20,
  "Inscripcion Negra": 20
};

const emptyData = {
  aspirantes: [],
  directores: [
    { id: 1, nombre: "Rafael Minaya", email: "direccion@fmk.org", telefono: "809-555-0184", club: "Dojo Central", provincia: "Distrito Nacional", ciudad: "Santo Domingo", cinta: "Negra" }
  ],
  eventos: [
    { id: 1, tipo: "Examen", titulo: "Examen de ascenso amarillo", fecha: today, hora: "09:00", lugar: "Dojo Central", ciudad: "Santo Domingo", cinta: "Amarilla", director: "Rafael Minaya", categoria: "Juvenil", kumite: false, kata: true, recordatorio: "24 horas antes" }
  ],
  pagos: [],
  certificados: [],
  documentos: [],
  ranking: [
    { id: 1, posicion: 1, foto: "", nombre: "Valeria Santos", pais: "Republica Dominicana", club: "Dojo Central", categoria: "Senior", estilo: "Kumite", cinta: "Negra", puntos: 1285, oro: 8, plata: 2, bronce: 1 },
    { id: 2, posicion: 2, foto: "", nombre: "Mateo Alvarez", pais: "Mexico", club: "Bushido MX", categoria: "Senior", estilo: "Kata", cinta: "Negra", puntos: 1190, oro: 6, plata: 4, bronce: 2 },
    { id: 3, posicion: 3, foto: "", nombre: "Camila Herrera", pais: "Colombia", club: "Andes Dojo", categoria: "Junior", estilo: "Point Fighting", cinta: "Marron", puntos: 1064, oro: 5, plata: 3, bronce: 4 }
  ],
  usuarios: [],
  administradores: [],
  inscripciones: [],
  calendario: [],
  competencias: [],
  noticias: []
};

const state = {
  view: "Dashboard",
  page: 1,
  search: "",
  filter: "",
  editId: null,
  data: JSON.parse(localStorage.getItem(STORE_KEY) || "null") || emptyData
};

const save = () => localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
const byId = (id) => document.getElementById(id);
const view = byId("view");
const title = byId("viewTitle");
const money = (value) => `$${Number(value || 0).toFixed(2)}`;

const fields = {
  aspirantes: [
    ["nombreCompleto", "Nombre Completo", "text", true],
    ["cedula", "Cedula", "text", true],
    ["fechaNacimiento", "Fecha de nacimiento", "date", true],
    ["edad", "Edad", "number", true],
    ["sexo", "Sexo", "select", true, ["Femenino", "Masculino", "Otro"]],
    ["email", "Correo electronico", "email", true],
    ["telefono", "Telefono", "tel", true],
    ["direccion", "Direccion", "text", true],
    ["provincia", "Provincia", "text", true],
    ["ciudad", "Ciudad", "text", true],
    ["colegio", "Colegio", "text", true],
    ["curso", "Curso", "text", true],
    ["clubDojo", "Club o Dojo", "text", true],
    ["directorResponsable", "Director Responsable", "text", true],
    ["estiloCombate", "Estilo de Combate", "select", true, ["Karate Tradicional", "Kumite", "Kata", "Full Contact", "Point Fighting"]],
    ["cintaActual", "Cinta Actual", "select", true, ["Blanca", "Amarilla", "Naranja", "Verde", "Azul", "Marron", "Negra"]],
    ["estado", "Estado", "select", true, ["Activo", "Pendiente", "Aprobado", "Inactivo"]]
  ],
  eventos: [
    ["tipo", "Tipo", "select", true, ["Examen", "Competencia"]],
    ["titulo", "Titulo", "text", true],
    ["fecha", "Fecha", "date", true],
    ["hora", "Hora", "time", true],
    ["lugar", "Lugar", "text", false],
    ["ciudad", "Ciudad", "text", false],
    ["cinta", "Cinta", "select", false, ["Blanca", "Amarilla", "Naranja", "Verde", "Azul", "Marron", "Negra"]],
    ["director", "Director", "text", false],
    ["categoria", "Categoria", "text", false],
    ["kumite", "Kumite", "checkbox", false],
    ["kata", "Kata", "checkbox", false],
    ["recordatorio", "Recordatorio", "text", false]
  ],
  pagos: [
    ["nombre", "Nombre", "text", true],
    ["concepto", "Concepto", "select", true, Object.keys(concepts)],
    ["valor", "Valor", "number", true],
    ["metodo", "Metodo de pago", "select", true, ["Tarjeta", "Transferencia", "PayPal", "Efectivo"]],
    ["estado", "Estado", "select", true, ["Pendiente", "Pagado", "Rechazado"]]
  ],
  directores: [
    ["nombre", "Nombre", "text", true],
    ["email", "Correo electronico", "email", true],
    ["telefono", "Telefono", "tel", true],
    ["club", "Club", "text", true],
    ["provincia", "Provincia", "text", true],
    ["ciudad", "Ciudad", "text", true],
    ["cinta", "Cinta", "select", true, ["Blanca", "Amarilla", "Naranja", "Verde", "Azul", "Marron", "Negra"]]
  ],
  ranking: [
    ["posicion", "Posicion", "number", true],
    ["nombre", "Nombre", "text", true],
    ["pais", "Pais", "text", true],
    ["club", "Club", "text", true],
    ["categoria", "Categoria", "text", true],
    ["estilo", "Estilo", "select", true, ["Karate Tradicional", "Kumite", "Kata", "Full Contact", "Point Fighting"]],
    ["cinta", "Cinta", "select", true, ["Blanca", "Amarilla", "Naranja", "Verde", "Azul", "Marron", "Negra"]],
    ["puntos", "Puntos", "number", true],
    ["oro", "Medallas de Oro", "number", true],
    ["plata", "Plata", "number", true],
    ["bronce", "Bronce", "number", true]
  ]
};

const columns = {
  aspirantes: ["foto", "nombreCompleto", "colegio", "curso", "estiloCombate", "cintaActual", "estado"],
  eventos: ["tipo", "titulo", "fecha", "hora", "ciudad", "cinta", "director"],
  pagos: ["nombre", "concepto", "valor", "metodo", "estado", "comprobante"],
  documentos: ["nombre", "tipo", "fecha", "autor", "tamano"],
  certificados: ["nombreCompleto", "numero", "cintaObtenida", "fecha", "director"],
  ranking: ["posicion", "foto", "nombre", "pais", "club", "categoria", "estilo", "cinta", "puntos", "oro", "plata", "bronce"],
  directores: ["nombre", "email", "telefono", "club", "provincia", "ciudad", "cinta"]
};

const labels = {
  foto: "Foto",
  nombreCompleto: "Nombre",
  estiloCombate: "Estilo",
  cintaActual: "Cinta",
  cintaObtenida: "Cinta obtenida",
  tamano: "Tamano"
};

const label = (key) => labels[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

const inputFor = ([name, text, type, required, options], value = "") => {
  if (type === "select") {
    return `<label><span>${text}</span><select name="${name}" ${required ? "required" : ""}><option value="">Seleccionar</option>${options.map((item) => `<option ${value === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>`;
  }
  if (type === "checkbox") {
    return `<label><span>${text}</span><select name="${name}"><option value="false">No</option><option value="true" ${value ? "selected" : ""}>Si</option></select></label>`;
  }
  return `<label><span>${text}</span><input name="${name}" type="${type}" value="${value || ""}" ${required ? "required" : ""}></label>`;
};

const formData = (form) => {
  const data = Object.fromEntries(new FormData(form).entries());
  for (const key of ["edad", "valor", "posicion", "puntos", "oro", "plata", "bronce"]) {
    if (key in data) data[key] = Number(data[key]);
  }
  for (const key of ["kumite", "kata"]) {
    if (key in data) data[key] = data[key] === "true";
  }
  return data;
};

const upsert = async (collection, record) => {
  const id = state.editId || record.id || Date.now();
  const item = { ...record, id, comprobante: record.comprobante || (collection === "pagos" ? `FMK-${id}` : record.comprobante) };
  const existing = state.data[collection].findIndex((row) => row.id === id);
  if (existing >= 0) state.data[collection][existing] = item;
  else state.data[collection].push(item);
  save();
  state.editId = null;

  try {
    await fetch(`${API}/${collection}${existing >= 0 ? `?id=${id}` : ""}`, {
      method: existing >= 0 ? "PUT" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(item)
    });
  } catch {
    // Local persistence keeps the interface usable when Netlify Functions are unavailable.
  }
};

const remove = async (collection, id) => {
  state.data[collection] = state.data[collection].filter((row) => row.id !== id);
  save();
  try {
    await fetch(`${API}/${collection}?id=${id}`, { method: "DELETE" });
  } catch {}
  render();
};

const filtered = (collection) => {
  const source = [...(state.data[collection] || [])];
  const term = state.search.toLowerCase();
  return source
    .filter((row) => !term || JSON.stringify(row).toLowerCase().includes(term))
    .filter((row) => !state.filter || Object.values(row).includes(state.filter))
    .sort((a, b) => (collection === "ranking" ? Number(b.puntos) - Number(a.puntos) : Number(b.id) - Number(a.id)));
};

const renderTable = (collection, options = {}) => {
  const tpl = byId("tableTemplate").content.cloneNode(true);
  const rows = filtered(collection);
  const limit = 8;
  const maxPage = Math.max(Math.ceil(rows.length / limit), 1);
  state.page = Math.min(state.page, maxPage);
  const pageRows = rows.slice((state.page - 1) * limit, state.page * limit);
  const keys = columns[collection] || Object.keys(pageRows[0] || {});
  tpl.querySelector("thead").innerHTML = `<tr>${keys.map((key) => `<th>${label(key)}</th>`).join("")}<th>Acciones</th></tr>`;
  tpl.querySelector("tbody").innerHTML = pageRows
    .map((row) => `<tr>${keys.map((key) => `<td>${cell(key, row)}</td>`).join("")}<td class="row-actions">${actions(collection, row, options)}</td></tr>`)
    .join("") || `<tr><td colspan="${keys.length + 1}">No hay registros para mostrar.</td></tr>`;
  const filter = tpl.querySelector("[data-filter]");
  const values = [...new Set(rows.flatMap((row) => Object.values(row).filter((value) => typeof value === "string" && value.length < 32)))];
  filter.innerHTML = `<option value="">Todos</option>${values.map((value) => `<option ${state.filter === value ? "selected" : ""}>${value}</option>`).join("")}`;
  tpl.querySelector("[data-search]").value = state.search;
  tpl.querySelector("[data-page]").textContent = `Pagina ${state.page} de ${maxPage}`;
  return tpl;
};

const cell = (key, row) => {
  if (key === "foto") return `<span class="icon-photo">${(row.nombre || row.nombreCompleto || "?").slice(0, 1)}</span>`;
  if (key === "valor") return money(row[key]);
  if (key === "tamano") return `${Math.max(Math.round((row[key] || 0) / 1024), 1)} KB`;
  if (key === "estado") return `<span class="status-pill">${row[key]}</span>`;
  return row[key] ?? "";
};

const actions = (collection, row, options) => {
  const base = `<button class="btn btn-secondary" data-edit="${collection}:${row.id}" type="button">Editar</button><button class="btn btn-secondary" data-delete="${collection}:${row.id}" type="button">Eliminar</button>`;
  if (collection === "documentos") return `${base}<button class="btn btn-primary" data-view-doc="${row.id}" type="button">Ver</button><button class="btn btn-secondary" data-download-doc="${row.id}" type="button">Descargar</button>`;
  if (collection === "certificados") return `${base}<button class="btn btn-primary" data-print-cert="${row.id}" type="button">Ver PDF</button><button class="btn btn-secondary" data-print-cert="${row.id}" type="button">Imprimir</button>`;
  if (options.pay) return `${base}<button class="btn btn-primary" data-pay="${row.nombreCompleto || row.nombre}" type="button">Pagar</button>`;
  return base;
};

const moduleForm = (collection, heading, options = {}) => {
  const edit = state.data[collection].find((row) => row.id === state.editId) || {};
  return `<section class="module-card full"><h2>${heading}</h2><form class="admin-form" data-form="${collection}">
    ${fields[collection].map((field) => inputFor(field, edit[field[0]])).join("")}
    <div class="form-actions span-4">
      <button class="btn btn-primary" type="submit">${state.editId ? "Editar" : "Registrar"}</button>
      <button class="btn btn-secondary" data-clear type="button">Limpiar</button>
      ${options.extra || ""}
    </div>
  </form></section><section class="module-card full" data-table-host></section>`;
};

const renderCrud = (collection, heading, options = {}) => {
  view.innerHTML = moduleForm(collection, heading, options);
  view.querySelector("[data-table-host]").append(renderTable(collection, options));
};

const dashboard = () => {
  const aspirantes = state.data.aspirantes.length;
  const eventos = state.data.eventos.length;
  const examenes = state.data.eventos.filter((event) => event.tipo === "Examen").length;
  const pagos = state.data.pagos.length;
  const certificados = state.data.certificados.length;
  const upcoming = state.data.eventos.filter((event) => event.fecha >= today).slice(0, 5);
  view.innerHTML = `
    <div class="dashboard-grid">
      ${metric("Total Aspirantes", aspirantes)}
      ${metric("Total Directores", state.data.directores.length)}
      ${metric("Total Eventos", eventos)}
      ${metric("Total Examenes", examenes)}
      ${metric("Total Pagos", pagos)}
      ${metric("Total Certificados", certificados)}
      <section class="module-card wide"><h2>Proximos Eventos</h2>${upcoming.map((event) => `<p><strong>${event.fecha}</strong> ${event.titulo}</p>`).join("") || "<p>No hay eventos proximos.</p>"}</section>
      <section class="module-card wide"><h2>Ranking Top 10</h2>${state.data.ranking.slice(0, 10).map((row) => `<p>${row.posicion}. ${row.nombre} - ${row.puntos} pts</p>`).join("")}</section>
      <section class="module-card wide"><h2>Aspirantes registrados</h2><canvas data-chart="aspirantes"></canvas></section>
      <section class="module-card wide"><h2>Pagos mensuales</h2><canvas data-chart="pagos"></canvas></section>
      <section class="module-card wide"><h2>Cintas obtenidas</h2><canvas data-chart="cintas"></canvas></section>
      <section class="module-card wide"><h2>Participacion por provincia</h2><canvas data-chart="provincias"></canvas></section>
    </div>`;
  drawCharts();
};

const metric = (text, count) => `<article class="metric-card"><strong>${count}</strong><span>${text}</span></article>`;

const calendar = () => {
  const days = Array.from({ length: 35 }, (_, index) => {
    const day = new Date();
    day.setDate(1 + index);
    const date = day.toISOString().slice(0, 10);
    const events = state.data.eventos.filter((event) => event.fecha === date);
    return `<div class="calendar-day"><strong>${day.getDate()}</strong>${events.map((event) => `<div class="event-chip">${event.tipo}: ${event.titulo}</div>`).join("")}</div>`;
  });
  view.innerHTML = `<section class="module-card full"><div class="calendar-controls"><button class="btn btn-primary" data-view-mode="dia">Dia</button><button class="btn btn-secondary" data-view-mode="semana">Semana</button><button class="btn btn-secondary" data-view-mode="mes">Mes</button></div><div class="calendar-grid">${days.join("")}</div></section>`;
};

const documents = () => {
  view.innerHTML = `<section class="module-card full"><h2>Documentos PDF</h2><form class="admin-form" id="documentForm">
    <label><span>PDF</span><input name="file" type="file" accept="application/pdf" required></label>
    <label><span>Tipo</span><select name="tipo" required><option>Certificados</option><option>Reglamentos</option><option>Convocatorias</option><option>Resultados</option><option>Actas</option></select></label>
    <label><span>Autor</span><input name="autor" required value="FMK"></label>
    <div class="form-actions"><button class="btn btn-primary" type="submit">Subir PDF</button></div>
  </form></section><section class="module-card full" data-table-host></section>`;
  view.querySelector("[data-table-host]").append(renderTable("documentos"));
};

const certificates = () => {
  const options = state.data.aspirantes.map((row) => `<option value="${row.id}">${row.nombreCompleto}</option>`).join("");
  view.innerHTML = `<section class="module-card full"><h2>Generacion de certificados</h2><form class="admin-form" id="certForm">
    <label><span>Aspirante aprobado</span><select name="aspiranteId" required>${options}</select></label>
    <label><span>Cinta obtenida</span><select name="cintaObtenida" required><option>Amarilla</option><option>Naranja</option><option>Verde</option><option>Azul</option><option>Marron</option><option>Negra</option></select></label>
    <label><span>Fecha</span><input name="fecha" type="date" required value="${today}"></label>
    <label><span>Director</span><input name="director" required></label>
    <div class="form-actions span-4"><button class="btn btn-primary" type="submit">Generar certificado</button></div>
  </form></section><section class="module-card full" id="certificatePreview"></section><section class="module-card full" data-table-host></section>`;
  view.querySelector("[data-table-host]").append(renderTable("certificados"));
};

const renderCertificate = (cert) => {
  byId("certificatePreview").innerHTML = `<div class="certificate" id="printableCertificate">
    <img src="assets/icons/logo-fmk.svg" alt="Logo FMK" width="72" height="72">
    <h3>Federacion Mundial de Karate</h3>
    <p>Certifica que <strong>${cert.nombreCompleto}</strong> obtuvo la cinta <strong>${cert.cintaObtenida}</strong>.</p>
    <p>Certificado No. ${cert.numero} | Fecha ${cert.fecha} | Director ${cert.director}</p>
    <div class="qr">QR</div>
    <p>Sello digital: ${cert.selloDigital}</p>
    <div class="form-actions"><button class="btn btn-primary" data-print-now type="button">Ver PDF</button><button class="btn btn-secondary" data-print-now type="button">Descargar PDF</button><button class="btn btn-secondary" data-print-now type="button">Imprimir</button></div>
  </div>`;
};

const reports = () => {
  view.innerHTML = `<section class="module-card full"><h2>Reportes</h2><p>Exporta PDF o Excel desde cualquier tabla. Los reportes combinan aspirantes, pagos, documentos, certificados, eventos y ranking.</p></section>`;
  view.append(renderTable("ranking"));
};

const simple = (text) => {
  view.innerHTML = `<section class="module-card full"><h2>${text}</h2><p>Modulo preparado dentro del ecosistema FMK con busqueda, filtros, paginacion y exportacion en las tablas relacionadas.</p></section>`;
};

const render = () => {
  title.textContent = state.view;
  state.search = "";
  state.filter = "";
  state.page = 1;
  document.querySelectorAll(".nav-item").forEach((button) => button.classList.toggle("is-active", button.dataset.view === state.view));
  if (state.view === "Dashboard" || state.view === "Inicio") return dashboard();
  if (state.view === "Inscripciones" || state.view === "Aspirantes") return renderCrud("aspirantes", "Registro de aspirantes", { pay: true });
  if (state.view === "Directores") return renderCrud("directores", "Directores responsables");
  if (state.view === "Eventos" || state.view === "Examenes" || state.view === "Competencias") return renderCrud("eventos", "Gestion de eventos");
  if (state.view === "Calendario") return calendar();
  if (state.view === "Pagos") return renderCrud("pagos", "Sistema de pagos", { extra: `<button class="btn btn-secondary" data-open-payment type="button">Pagar</button>` });
  if (state.view === "Certificados") return certificates();
  if (state.view === "Documentos") return documents();
  if (state.view === "Ranking Mundial") return renderCrud("ranking", "Ranking Mundial");
  if (state.view === "Reportes") return reports();
  if (state.view === "Cerrar Sesion") location.href = "index.html";
  return simple(state.view);
};

const drawCharts = () => {
  document.querySelectorAll("canvas").forEach((canvas, index) => {
    const ctx = canvas.getContext("2d");
    const values = [state.data.aspirantes.length + 2, state.data.pagos.length + 1, state.data.certificados.length + 1, state.data.eventos.length + 3, state.data.ranking.length + 4 + index];
    canvas.width = canvas.clientWidth * devicePixelRatio;
    canvas.height = canvas.clientHeight * devicePixelRatio;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    values.forEach((value, i) => {
      const height = value * 18;
      ctx.fillStyle = i % 2 ? "#f6d56f" : "#d4af37";
      ctx.fillRect(26 + i * 58, canvas.clientHeight - height - 18, 34, height);
    });
  });
};

const exportRows = (format) => {
  const collection = view.querySelector("[data-table-host]") ? currentCollection() : "ranking";
  const rows = filtered(collection);
  const content = rows.map((row) => Object.values(row).join(",")).join("\n");
  const blob = new Blob([content], { type: format === "excel" ? "text/csv" : "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `fmk-${collection}.${format === "excel" ? "csv" : "pdf"}`;
  link.click();
  URL.revokeObjectURL(link.href);
};

const currentCollection = () => {
  if (["Inscripciones", "Aspirantes"].includes(state.view)) return "aspirantes";
  if (state.view === "Directores") return "directores";
  if (["Eventos", "Examenes", "Competencias"].includes(state.view)) return "eventos";
  if (state.view === "Pagos") return "pagos";
  if (state.view === "Documentos") return "documentos";
  if (state.view === "Certificados") return "certificados";
  return "ranking";
};

byId("adminNav").innerHTML = navItems.map((item) => `<button class="nav-item" data-view="${item}" type="button">${item}</button>`).join("");

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.view) {
    state.view = target.dataset.view;
    document.querySelector(".sidebar").classList.remove("is-open");
    render();
  }
  if (target.id === "toggleSidebar") document.querySelector(".sidebar").classList.toggle("is-open");
  if (target.dataset.clear !== undefined) {
    state.editId = null;
    render();
  }
  if (target.dataset.edit) {
    const [, id] = target.dataset.edit.split(":");
    state.editId = Number(id);
    render();
  }
  if (target.dataset.delete) {
    const [collection, id] = target.dataset.delete.split(":");
    remove(collection, Number(id));
  }
  if (target.dataset.prev !== undefined && state.page > 1) {
    state.page -= 1;
    rerenderTable();
  }
  if (target.dataset.next !== undefined) {
    state.page += 1;
    rerenderTable();
  }
  if (target.dataset.export) exportRows(target.dataset.export);
  if (target.dataset.pay || target.dataset.openPayment !== undefined) openPayment(target.dataset.pay || "");
  if (target.dataset.closeModal !== undefined) byId("paymentModal").hidden = true;
  if (target.dataset.printNow !== undefined || target.dataset.printCert) window.print();
  if (target.dataset.viewDoc || target.dataset.downloadDoc) {
    const doc = state.data.documentos.find((row) => row.id === Number(target.dataset.viewDoc || target.dataset.downloadDoc));
    if (doc?.url) window.open(doc.url, "_blank", "noopener");
  }
});

document.addEventListener("input", (event) => {
  if (event.target.matches("[data-search]")) {
    state.search = event.target.value;
    state.page = 1;
    rerenderTable();
  }
  if (event.target.matches("[data-filter]")) {
    state.filter = event.target.value;
    state.page = 1;
    rerenderTable();
  }
  if (event.target.name === "concepto") {
    const form = event.target.form;
    if (form?.valor) form.valor.value = concepts[event.target.value] || "";
  }
});

document.addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.form) {
    await upsert(form.dataset.form, formData(form));
    render();
  }
  if (form.id === "documentForm") uploadDocument(form);
  if (form.id === "certForm") {
    const data = formData(form);
    const aspirante = state.data.aspirantes.find((row) => row.id === Number(data.aspiranteId));
    const cert = { ...data, id: Date.now(), nombreCompleto: aspirante?.nombreCompleto || "Aspirante FMK", numero: `FMK-${Date.now()}`, selloDigital: crypto.randomUUID() };
    state.data.certificados.push(cert);
    save();
    renderCertificate(cert);
    rerenderTable();
  }
  if (form.id === "paymentForm") {
    await upsert("pagos", formData(form));
    byId("paymentModal").hidden = true;
    render();
  }
});

const rerenderTable = () => {
  const host = view.querySelector("[data-table-host]");
  if (!host) return;
  host.innerHTML = "";
  host.append(renderTable(currentCollection(), { pay: ["Inscripciones", "Aspirantes"].includes(state.view) }));
};

const uploadDocument = async (form) => {
  const file = form.file.files[0];
  if (!file || file.type !== "application/pdf") {
    form.file.setCustomValidity("Solo se permiten archivos PDF.");
    form.reportValidity();
    return;
  }
  const doc = { id: Date.now(), nombre: file.name, tipo: form.tipo.value, fecha: today, autor: form.autor.value, tamano: file.size, url: URL.createObjectURL(file) };
  state.data.documentos.push(doc);
  save();
  try {
    await fetch(`${API}/upload-document`, { method: "POST", body: new FormData(form) });
  } catch {}
  render();
};

const openPayment = (name) => {
  const modal = byId("paymentModal");
  byId("paymentForm").innerHTML = fields.pagos.map((field) => inputFor(field, field[0] === "nombre" ? name : "")).join("") + `<div class="form-actions span-2"><button class="btn btn-primary" type="submit">Generar comprobante</button></div>`;
  modal.hidden = false;
};

render();
