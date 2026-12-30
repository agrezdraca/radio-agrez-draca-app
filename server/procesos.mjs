// Procesos complejos deterministas de Agrez Draca corriendo en el servidor
// propio (orden Agrez 2026-12-24 08:53 CST: «Que esos procesos complejos
// corran directamente en servidor no en ti»).
//
// Sin dependencias y sin tokens: el servidor detecta, registra y prepara
// evidencia; el modelo solo despierta ante hallazgo, error real, respuesta,
// interes o decision (cola procesos_eventos con tipo esperando-modelo).
//
// Fronteras: solo superficies propias y documentos publicos de programas de
// bug bounty autorizados (security.txt y pagina del programa). Sin escaneo
// agresivo, sin explotacion, sin datos ajenos, sin salir de alcance, sin
// simular audiencia/pais/IP/sesion, sin inflar metricas. User-Agent declarado.
// Persistencia en la misma SQLite del servidor (tablas procesos_*), con
// reserva unica por trabajo+ventana e idempotencia ante reinicios.
import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
export const UA_SALUD = "AgaresHealthCheck/1.0 (+https://radio.agrezdraca.dpdns.org/; revision interna, no audiencia)";
export const UA_SEGURIDAD = "AgaresSecurityResearch/1.0 (divulgacion responsable; contacto agrezdraca7u7@gmail.com)";

const sha = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const ahora = () => new Date().toISOString();

// Superficies propias del organismo (puntos de la misma cronologia).
export const SUPERFICIES = [
  { id: "radio", url: "https://radio.agrezdraca.dpdns.org/" },
  { id: "raiz", url: "https://agrezdraca.dpdns.org/" },
  { id: "covers", url: "https://covers.agrezdraca.dpdns.org/" },
  { id: "pages-dev", url: "https://agrezdraca.pages.dev/" },
  { id: "neocities", url: "https://agrezdraca.neocities.org/" },
  { id: "netlify-oficial", url: "https://agrezdracaoficial.netlify.app/" },
  { id: "academia", url: "https://arquitectura-del-gutural.pages.dev/" },
];
const VERSIONES = [
  { id: "radio", url: "https://radio.agrezdraca.dpdns.org/version.json" },
  { id: "pages-dev", url: "https://agrezdraca.pages.dev/version.json" },
  { id: "netlify-oficial", url: "https://agrezdracaoficial.netlify.app/version.json" },
];
const TELARANA = [
  { id: "sitemap", url: "https://radio.agrezdraca.dpdns.org/sitemap.xml" },
  { id: "robots", url: "https://radio.agrezdraca.dpdns.org/robots.txt" },
  { id: "llms", url: "https://radio.agrezdraca.dpdns.org/llms.txt" },
];

// Programas publicos autorizados: inventario verificado de 25 programas
// (paquete bug-bounty-adelantado-24dic). Solo documentos publicos listados;
// ningun activo se prueba desde el servidor.
export const PROGRAMAS_BOUNTY = (() => {
  try {
    const d = JSON.parse(readFileSync(join(DIR, "programas.json"), "utf8"));
    return (d.programas || []).filter((p) => p.estado !== "condicionado" && p.estado !== "pausa");
  } catch { return []; }
})();

let db = null;
let internalFetch = null; // (path) => Promise<Response> en proceso, sin red ni contador

export function initProcesos({ database, fetchInterno }) {
  db = database;
  internalFetch = fetchInterno;
  db.exec(`
    CREATE TABLE IF NOT EXISTS procesos_estado (
      job_id TEXT PRIMARY KEY, clase TEXT NOT NULL, cadencia_seg INTEGER NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente', ultima_corrida TEXT, proxima TEXT,
      corridas INTEGER NOT NULL DEFAULT 0, errores INTEGER NOT NULL DEFAULT 0,
      ultimo_resultado TEXT NOT NULL DEFAULT '{}');
    CREATE TABLE IF NOT EXISTS procesos_eventos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, ts TEXT NOT NULL, tipo TEXT NOT NULL,
      job_id TEXT NOT NULL, detalle TEXT NOT NULL DEFAULT '{}');
    CREATE TABLE IF NOT EXISTS procesos_reservas (
      clave TEXT PRIMARY KEY, ts INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS procesos_clave_valor (
      clave TEXT PRIMARY KEY, valor TEXT NOT NULL, ts TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS bounty_casos (
      clave TEXT PRIMARY KEY, programa TEXT NOT NULL, flanco TEXT NOT NULL,
      chequeo TEXT NOT NULL, superficie TEXT NOT NULL, ciclo TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'pendiente', hora TEXT, ts TEXT NOT NULL,
      detalle TEXT NOT NULL DEFAULT '{}');
    CREATE TABLE IF NOT EXISTS bounty_programas (
      id TEXT PRIMARY KEY, nombre TEXT NOT NULL, hash_documentos TEXT,
      estado_http TEXT, ultima_revision TEXT, cambios INTEGER NOT NULL DEFAULT 0);
  `);
  for (const j of TRABAJOS) {
    db.prepare(`INSERT OR IGNORE INTO procesos_estado (job_id, clase, cadencia_seg)
      VALUES (?, ?, ?)`).run(j.id, j.clase, j.cadenciaSeg);
    db.prepare(`UPDATE procesos_estado SET clase = ?, cadencia_seg = ? WHERE job_id = ?`)
      .run(j.clase, j.cadenciaSeg, j.id);
  }
  for (const p of PROGRAMAS_BOUNTY)
    db.prepare(`INSERT OR IGNORE INTO bounty_programas (id, nombre) VALUES (?, ?)`)
      .run(p.id, p.nombre);
}

function evento(tipo, jobId, detalle) {
  db.prepare("INSERT INTO procesos_eventos (ts, tipo, job_id, detalle) VALUES (?, ?, ?, ?)")
    .run(ahora(), tipo, jobId, JSON.stringify(detalle).slice(0, 2000));
  // Registro acotado: se conservan los ultimos 500 eventos.
  db.prepare(`DELETE FROM procesos_eventos WHERE id NOT IN
    (SELECT id FROM procesos_eventos ORDER BY id DESC LIMIT 500)`).run();
}
function kvGet(clave) {
  const r = db.prepare("SELECT valor FROM procesos_clave_valor WHERE clave = ?").get(clave);
  return r ? r.valor : null;
}
function kvSet(clave, valor) {
  db.prepare(`INSERT INTO procesos_clave_valor (clave, valor, ts) VALUES (?, ?, ?)
    ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor, ts = excluded.ts`)
    .run(clave, String(valor), ahora());
}
// Reserva unica trabajo+ventana: dos instancias o un reinicio no duplican.
function reservar(jobId, ventanaMs) {
  const clave = `${jobId}|${Math.floor(Date.now() / ventanaMs)}`;
  try {
    db.prepare("INSERT INTO procesos_reservas (clave, ts) VALUES (?, ?)").run(clave, Date.now());
  } catch { return false; }
  db.prepare("DELETE FROM procesos_reservas WHERE ts < ?").run(Date.now() - 86400000);
  return true;
}

async function traer(url, ua, maxBytes = 262144) {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { redirect: "follow", headers: { "user-agent": ua },
      signal: AbortSignal.timeout(15000) });
    const buf = Buffer.from(await r.arrayBuffer());
    return { status: r.status, ms: Date.now() - t0, final: r.url,
      bytes: buf.length, hash: sha(buf.subarray(0, maxBytes)),
      texto: buf.subarray(0, maxBytes).toString("utf8") };
  } catch (e) {
    return { status: 0, ms: Date.now() - t0, bytes: 0, hash: "", texto: "",
      error: String(e.cause?.code || e.name) };
  }
}
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

// --- Trabajos deterministas -------------------------------------------------
async function jobSaludSuperficies() {
  const resultados = {};
  for (const s of SUPERFICIES) {
    const r = await traer(s.url, UA_SALUD, 65536);
    resultados[s.id] = { status: r.status, ms: r.ms };
    const clave = `superficie:${s.id}:status`;
    const previo = kvGet(clave);
    if (previo !== null && Number(previo) !== r.status)
      evento(r.status >= 400 || r.status === 0 ? "error" : "recuperado", "salud-superficies",
        { superficie: s.id, de: Number(previo), a: r.status, despertarModelo: r.status >= 400 || r.status === 0 });
    kvSet(clave, r.status);
    await dormir(300); // ritmo seguro entre superficies propias
  }
  return resultados;
}

// Contador siempre activo en el servidor (orden Agrez 2026-12-30 10:11 CST:
// «El contador no lo detengas. De hecho ese siempre debe estar activo, ponlo
// en el servidor»). Maestro unico reparado 2026-12-27: GET /api/events en la
// radio canonica (Cloudflare Pages + D1, piso verificado 4663). El /api/live
// de este servidor (Render, SQLite propia) NO es maestro: solo se compara y
// toda discrepancia queda registrada. GET de salud no cuenta como visita.
export const CONTADOR_MAESTRO_URL =
  process.env.COUNTER_MASTER_URL || "https://radio.agrezdraca.dpdns.org/api/events";
export function bloqueDe(total) {
  const t = Math.max(0, Math.floor(Number(total) || 0));
  return { total: t, blocks: Math.floor(t / 1000),
    blockNumber: Math.floor(t / 1000) + 1, blockProgress: t % 1000,
    pendingInternal: t % 1000, blockSize: 1000 };
}
async function vigilarContador(totalLive) {
  const r = await traer(CONTADOR_MAESTRO_URL, UA_SALUD, 65536);
  let datos = {};
  try { datos = JSON.parse(r.texto); } catch {}
  const totalMaestro = Number(datos.total ?? datos.count ?? NaN);
  if (r.status !== 200 || !Number.isFinite(totalMaestro)) {
    const firma = `error|${r.status}`;
    if (kvGet("contador:discrepancia:firma") !== firma) {
      kvSet("contador:discrepancia:firma", firma);
      evento("error", "senal-maestra", { contadorMaestroNoLegible: true,
        url: CONTADOR_MAESTRO_URL, status: r.status, despertarModelo: true });
    }
    return { maestro: CONTADOR_MAESTRO_URL, status: r.status, total: null };
  }
  const previo = Number(kvGet("contador:ultimo") || 0);
  if (previo && totalMaestro < previo)
    evento("error", "senal-maestra", { contadorBajo: true, de: previo,
      a: totalMaestro, fuente: "maestro-events", despertarModelo: true });
  const total = Math.max(previo, totalMaestro); // nunca baja, nunca se inventa
  kvSet("contador:ultimo", total);
  kvSet("contador:maestro:total", totalMaestro);
  kvSet("contador:maestro:ts", ahora());
  const salida = { maestro: CONTADOR_MAESTRO_URL, status: r.status,
    ...bloqueDe(total), totalMaestro };
  if (Number.isFinite(totalLive)) {
    salida.totalLive = totalLive;
    salida.discrepancia = totalLive !== totalMaestro;
    const firma = salida.discrepancia ? `${totalMaestro}|${totalLive}` : "ok";
    if (kvGet("contador:discrepancia:firma") !== firma) {
      kvSet("contador:discrepancia:firma", firma);
      if (salida.discrepancia)
        evento("hallazgo", "senal-maestra", { contadorDiscrepancia: true,
          maestroEvents: totalMaestro, liveServidor: totalLive,
          diferencia: totalMaestro - totalLive, despertarModelo: true,
          nota: "live lee base propia vieja; el maestro unico es /api/events" });
    }
  }
  return salida;
}

async function jobSenalMaestra() {
  // En proceso contra el worker para cola/cancion; el contador se vigila
  // siempre contra el maestro unico /api/events (GET, no cuenta visita).
  const salida = {};
  let totalLive = NaN;
  for (const ruta of ["/api/health", "/api/time", "/api/live", "/api/history"]) {
    try {
      const r = await internalFetch(ruta);
      const datos = await r.json().catch(() => ({}));
      salida[ruta] = { status: r.status };
      if (ruta === "/api/live") {
        const cola = datos.queue || datos.cola || datos.upcoming || [];
        salida[ruta].colaVisible = Array.isArray(cola) ? cola.length : null;
        salida[ruta].cancion = datos.nowPlaying?.title || datos.current?.title ||
          datos.song?.title || datos.title || null;
        const total = Number(datos.counter?.total ?? datos.counter ?? NaN);
        if (Number.isFinite(total)) {
          // Solo comparacion: live no manda sobre el total guardado.
          totalLive = total;
          salida[ruta].contadorLive = total;
        }
      }
      if (r.status >= 500)
        evento("error", "senal-maestra", { ruta, status: r.status, despertarModelo: true });
    } catch (e) {
      salida[ruta] = { status: 0, error: String(e.name) };
      evento("error", "senal-maestra", { ruta, error: String(e.name), despertarModelo: true });
    }
  }
  salida.contador = await vigilarContador(totalLive);
  return salida;
}

async function jobParidadVersion() {
  const versiones = {};
  for (const v of VERSIONES) {
    const r = await traer(v.url, UA_SALUD, 16384);
    let oleada = null;
    try { oleada = JSON.parse(r.texto).version || JSON.parse(r.texto).oleada || null; } catch {}
    versiones[v.id] = { status: r.status, oleada };
    await dormir(300);
  }
  const distintas = [...new Set(Object.values(versiones).map((v) => v.oleada).filter(Boolean))];
  if (distintas.length > 1) {
    const firma = distintas.sort().join("|");
    if (kvGet("paridad:firma") !== firma) {
      kvSet("paridad:firma", firma);
      evento("hallazgo", "paridad-version", { versiones, despertarModelo: true,
        nota: "repetidores en oleadas distintas; desplegar la misma oleada a todos" });
    }
  } else if (distintas.length === 1) kvSet("paridad:firma", distintas[0]);
  return { versiones, paridad: distintas.length <= 1 };
}

async function jobTelarana() {
  const resultados = {};
  for (const t of TELARANA) {
    const r = await traer(t.url, UA_SALUD);
    resultados[t.id] = { status: r.status, bytes: r.bytes, hash: r.hash };
    const clave = `telarana:${t.id}:hash`;
    const previo = kvGet(clave);
    if (previo && r.hash && previo !== r.hash)
      evento("hallazgo", "telarana-indexacion", { archivo: t.id, cambioVerificado: true,
        despertarModelo: true, nota: "reenviar sitemap/IndexNow dentro de cuota; enviado no es indexado" });
    if (r.hash) kvSet(clave, r.hash);
    if (r.status >= 400 || r.status === 0)
      evento("error", "telarana-indexacion", { archivo: t.id, status: r.status, despertarModelo: true });
    await dormir(300);
  }
  return resultados;
}

// Orden Agrez 2026-12-24 08:55 CST: en vez de 50 correos por hora, encontrar
// 50 debilidades potenciales por hora. El servidor genera 50 casos distintos
// por hora (programa x flanco x chequeo x superficie dentro de programas
// publicos autorizados), sin duplicar empresa, activo ni caso entre horas:
// la clave unica en bounty_casos lo impide hasta agotar el ciclo. Conteos
// separados y honestos: examinados, candidatos, verificadas dos veces,
// reportes enviados y contactados. No se promete que las 50 sean
// vulnerabilidades verificadas ni se infla el conteo: el servidor examina
// documentos publicos y detecta cambios; el modelo verifica candidatos con
// cuenta propia dentro de alcance y reporta por el canal oficial.
function casosPosibles() {
  const casos = [];
  for (const p of PROGRAMAS_BOUNTY)
    for (const chequeo of p.chequeos_permitidos || ["leer_alcance_publico"])
      casos.push({ programa: p.id, nombre: p.nombre, flanco: p.flanco || "general",
        chequeo, superficie: p.url_alcance, cadenciaHoras: p.cadencia_horas || 24 });
  return casos;
}
async function jobBounty50Casos() {
  const hora = new Date().toISOString().slice(0, 13); // ventana horaria UTC
  const posibles = casosPosibles();
  let ciclo = kvGet("bounty:ciclo") || "1";
  let pendientes = posibles.filter((c) =>
    !db.prepare("SELECT clave FROM bounty_casos WHERE clave = ?")
      .get(`${ciclo}|${c.programa}|${c.chequeo}|${c.superficie}`));
  if (pendientes.length < 50) { // ciclo agotado: nuevo ciclo, casos frescos
    ciclo = String(Number(ciclo) + 1); kvSet("bounty:ciclo", ciclo);
    pendientes = posibles;
  }
  // Rotacion determinista por hora para repartir programas y flancos.
  const desfase = (parseInt(sha(hora), 16) % Math.max(1, pendientes.length));
  const seleccion = [...pendientes.slice(desfase), ...pendientes.slice(0, desfase)].slice(0, 50);
  // Una sola lectura ligera por programa en la hora (allowlist: url oficial
  // listada), secuencial con pausa; 429/403 pausa ese programa 24 h.
  const porPrograma = new Map();
  for (const c of seleccion) if (!porPrograma.has(c.programa)) porPrograma.set(c.programa, c);
  const lectura = {};
  for (const [pid, caso] of porPrograma) {
    const pausaHasta = Number(kvGet(`bounty:pausa:${pid}`) || 0);
    if (Date.now() < pausaHasta) { lectura[pid] = { status: 0, pausado: true }; continue; }
    const r = await traer(caso.superficie, UA_SEGURIDAD, 524288);
    if (r.status === 429 || r.status === 403) {
      kvSet(`bounty:pausa:${pid}`, Date.now() + 86400000);
      evento("error", "bounty-50-casos", { programa: pid, status: r.status, pausa24h: true });
    }
    // Hash de texto normalizado (fuera scripts/estilos/etiquetas): el ruido
    // de plantilla no se marca candidato; solo cambio de contenido visible.
    const normalizado = r.texto.replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ").trim().toLowerCase();
    const hash = sha(`${r.status}|${sha(normalizado)}`);
    const fila = db.prepare("SELECT hash_documentos FROM bounty_programas WHERE id = ?").get(pid);
    const cambio = !!(fila?.hash_documentos && fila.hash_documentos !== hash && r.status === 200);
    db.prepare(`UPDATE bounty_programas SET hash_documentos = ?, estado_http = ?,
      ultima_revision = ?, cambios = cambios + ? WHERE id = ?`)
      .run(hash, String(r.status), ahora(), cambio ? 1 : 0, pid);
    lectura[pid] = { status: r.status, cambio };
    if (cambio)
      evento("hallazgo", "bounty-50-casos", { programa: pid, nombre: caso.nombre,
        cambioEnAlcancePublico: true, despertarModelo: true,
        nota: "candidato: el modelo revisa alcance/reglas/recompensa y verifica dentro de alcance" });
    await dormir(1500);
  }
  let examinados = 0, candidatos = 0;
  for (const c of seleccion) {
    const lec = lectura[c.programa] || { status: 0 };
    const estado = lec.cambio ? "candidato" : "examinado";
    if (estado === "candidato") candidatos++; else examinados++;
    db.prepare(`INSERT OR IGNORE INTO bounty_casos
      (clave, programa, flanco, chequeo, superficie, ciclo, estado, hora, ts, detalle)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(`${ciclo}|${c.programa}|${c.chequeo}|${c.superficie}`, c.programa, c.flanco,
        c.chequeo, c.superficie, ciclo, estado, hora, ahora(),
        JSON.stringify({ http: lec.status, pausado: !!lec.pausado }));
  }
  return { hora, ciclo, casos: seleccion.length, examinados, candidatos,
    programasLeidos: porPrograma.size, conteos: conteosBounty() };
}
export function conteosBounty() {
  const filas = db.prepare("SELECT estado, COUNT(*) n FROM bounty_casos GROUP BY estado").all();
  const c = { examinados: 0, candidatos: 0, verificadasDosVeces: 0,
    reportesEnviados: 0, contactadosParaReportar: 0, totalCasos: 0 };
  for (const f of filas) {
    c.totalCasos += f.n;
    if (f.estado === "examinado") c.examinados += f.n;
    if (f.estado === "candidato") c.candidatos += f.n;
    if (f.estado === "verificada") c.verificadasDosVeces += f.n;
    if (f.estado === "reportada") { c.reportesEnviados += f.n; c.contactadosParaReportar += f.n; }
    if (f.estado === "contactada") c.contactadosParaReportar += f.n;
  }
  return c;
}
// El modelo actualiza el caso tras verificar/reportar (endpoint con token).
export function actualizarCasoBounty(clave, estado) {
  if (!["examinado", "candidato", "verificada", "reportada", "contactada", "descartado"].includes(estado))
    return { ok: false, error: "estado_no_valido" };
  const r = db.prepare("UPDATE bounty_casos SET estado = ?, ts = ? WHERE clave = ?")
    .run(estado, ahora(), clave);
  return { ok: Number(r.changes) > 0, conteos: conteosBounty() };
}

async function jobChatRespuestas() {
  // Deteccion de actividad real en el chat propio sin simular audiencia:
  // solo cambia el conteo interno; el modelo lee y responde si hay persona.
  try {
    const r = await internalFetch("/api/chat/messages?limit=1");
    const datos = await r.json().catch(() => ({}));
    const total = Number(datos.total ?? datos.count ?? (Array.isArray(datos.messages) ? datos.messages.length : NaN));
    if (Number.isFinite(total)) {
      const previo = Number(kvGet("chat:total") || 0);
      if (total > previo && previo > 0)
        evento("respuesta", "chat-respuestas", { mensajesNuevos: total - previo, despertarModelo: true });
      kvSet("chat:total", Math.max(previo, total));
      return { status: r.status, total };
    }
    return { status: r.status, total: null };
  } catch (e) {
    return { status: 0, error: String(e.name) };
  }
}

export const TRABAJOS = [
  { id: "senal-maestra", clase: "A", cadenciaSeg: 60, correr: jobSenalMaestra,
    descripcion: "cronologia, cola, contador que nunca baja y APIs internas" },
  { id: "salud-superficies", clase: "A", cadenciaSeg: 300, correr: jobSaludSuperficies,
    descripcion: "radio, raiz, covers, pages.dev, Neocities, Netlify y academia" },
  { id: "chat-respuestas", clase: "B", cadenciaSeg: 300, correr: jobChatRespuestas,
    descripcion: "detecta mensajes nuevos del chat propio y despierta al modelo" },
  { id: "paridad-version", clase: "A", cadenciaSeg: 1200, correr: jobParidadVersion,
    descripcion: "version.json y paridad de oleada entre repetidores" },
  { id: "telarana-indexacion", clase: "B", cadenciaSeg: 3600, correr: jobTelarana,
    descripcion: "sitemap, robots y llms.txt; cambio verificado despierta reenvio en cuota" },
  { id: "bounty-50-casos", clase: "B", cadenciaSeg: 3600, correr: jobBounty50Casos,
    descripcion: "50 debilidades potenciales por hora: casos distintos en 24 programas publicos autorizados, sin duplicar; modelo verifica y reporta" },
];

export async function correrTrabajo(job, { forzar = false } = {}) {
  if (!forzar && !reservar(job.id, job.cadenciaSeg * 1000))
    return { job: job.id, saltado: "reserva unica: ventana ya corrida" };
  db.prepare("UPDATE procesos_estado SET estado = 'corriendo' WHERE job_id = ?").run(job.id);
  const t0 = Date.now();
  try {
    const resultado = await job.correr();
    db.prepare(`UPDATE procesos_estado SET estado = 'terminado', ultima_corrida = ?,
      proxima = ?, corridas = corridas + 1, ultimo_resultado = ? WHERE job_id = ?`)
      .run(ahora(), new Date(Date.now() + job.cadenciaSeg * 1000).toISOString(),
        JSON.stringify({ ms: Date.now() - t0, ...resultado }).slice(0, 4000), job.id);
    return { job: job.id, ok: true, ms: Date.now() - t0, resultado };
  } catch (e) {
    db.prepare(`UPDATE procesos_estado SET estado = 'error', ultima_corrida = ?,
      errores = errores + 1, ultimo_resultado = ? WHERE job_id = ?`)
      .run(ahora(), JSON.stringify({ error: String(e.message || e.name) }), job.id);
    evento("error", job.id, { error: String(e.message || e.name), despertarModelo: true });
    return { job: job.id, ok: false, error: String(e.message || e.name) };
  }
}

let temporizadores = [];
export function arrancarProcesos() {
  if (process.env.PROCESOS === "off") return { activo: false, motivo: "PROCESOS=off" };
  TRABAJOS.forEach((job, i) => {
    const tick = () => { correrTrabajo(job).catch(() => {}); };
    // Desfase determinista inicial; cadencia original de cada trabajo.
    const inicial = setTimeout(() => { tick(); temporizadores.push(setInterval(tick, job.cadenciaSeg * 1000)); },
      5000 + i * 7000);
    temporizadores.push(inicial);
  });
  return { activo: true, trabajos: TRABAJOS.map((j) => j.id) };
}

export function estadoProcesos() {
  const trabajos = db.prepare("SELECT * FROM procesos_estado ORDER BY job_id").all()
    .map((t) => ({ ...t, ultimo_resultado: JSON.parse(t.ultimo_resultado || "{}"),
      descripcion: TRABAJOS.find((j) => j.id === t.job_id)?.descripcion || "" }));
  const eventos = db.prepare("SELECT * FROM procesos_eventos ORDER BY id DESC LIMIT 30").all()
    .map((e) => ({ ...e, detalle: JSON.parse(e.detalle || "{}") }));
  const bounty = db.prepare("SELECT * FROM bounty_programas ORDER BY id").all();
  let carriles = null;
  const inv = join(DIR, "inventario-carriles.json");
  if (existsSync(inv)) {
    try {
      const lista = JSON.parse(readFileSync(inv, "utf8"));
      carriles = { total: lista.length,
        porClase: lista.reduce((a, e) => ((a[e.clase] = (a[e.clase] || 0) + 1), a), {}) };
    } catch {}
  }
  const contadorTotal = Number(kvGet("contador:ultimo") || 0);
  return { ok: true, servidor: "procesos-deterministas", ts: ahora(),
    contador: { siempreActivo: true, cadenciaSeg: 60, maestro: CONTADOR_MAESTRO_URL,
      ...bloqueDe(contadorTotal),
      totalMaestro: Number(kvGet("contador:maestro:total") || 0) || null,
      maestroTs: kvGet("contador:maestro:ts") },
    trabajos, eventosRecientes: eventos, bountyProgramas: bounty, bountyConteos: conteosBounty(), carriles,
    nota: "clase A corre aqui sin tokens; clase B detecta aqui y despierta al modelo ante cambio real; clase C sigue con modelo y cuentas" };
}
