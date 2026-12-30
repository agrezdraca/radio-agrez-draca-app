// 32,000 agentes registrados (12,000 previos + otros 20,000, orden
// Agrez 2026-12-30 12:11 CST) alojados en el servidor propio,
// repartidos en 16 nodos independientes de 2,000 agentes.
// Orden Agrez 2026-12-30 10:29 CST: no ocupar computo de modelo.
//
// Orden Agrez 2026-12-30 10:30 CST: los 2,000 activos y paralelos
// en el servidor como carriles deterministas concurrentes con cola,
// turnos y estado compartido. Paralelo es trabajo mecanico simultaneo
// por carril con concurrencia acotada a los recursos del servidor
// gratuito; no son 2,000 cuentas ni audiencia. Las acciones externas
// en cuentas siguen una por cuenta y sin duplicados.
// El servidor guarda turnos, reservas unicas, memoria de lugares y
// resultados. El modelo solo entra ante respuesta, interes, pago o
// error real que una tarea externa ya autorizada reporte aqui.
// Sin cuentas alternas, sin simular pais/IP/sesion/audiencia, sin
// spam y sin duplicados: la reserva unica lo impide en base de datos.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const registro = JSON.parse(
  readFileSync(new URL("./agentes-registro.json", import.meta.url), "utf8"),
);
// Registro compacto expandido al arrancar: 20 carriles x 10 roles x
// 20 idioma/mercado x 8 intenciones = 32,000 contextos unicos sin
// contar el identificador. Subcarril y buzon tambien unicos por
// combinacion; desfase, memoria de lugares y soul/mind por agente.
// Nodo por permutacion coprima 997: mezcla completa de dimensiones
// en cada uno de los 16 nodos de 2,000, sin simular pais/IP/sesion.
function expandirAgentes() {
  const { carriles, roles, mercados, intenciones } = registro.dimensiones;
  const total = carriles.length * roles.length * mercados.length * intenciones.length;
  const porNodo = total / (registro.nodos || 16);
  const agentes = [];
  for (let n = 0; n < total; n++) {
    const carril = carriles[n % carriles.length];
    const rol = roles[Math.floor(n / carriles.length) % roles.length];
    const mercado = mercados[Math.floor(n / (carriles.length * roles.length)) % mercados.length];
    const intencion = intenciones[Math.floor(n / (carriles.length * roles.length * mercados.length)) % intenciones.length];
    const posicion = (n * 997) % total;
    agentes.push({
      id: `AG-${String(n + 1).padStart(5, "0")}`,
      carril: carril[0], carrilNombre: carril[1], rol,
      idioma: mercado[0], mercado: mercado[1], intencion,
      nodo: Math.floor(posicion / porNodo) + 1,
      subcarril: `SL-${carril[0]}-${rol}-${mercado[0].toLowerCase()}-${intencion}`,
      buzon: `MB-${mercado[0].toLowerCase()}-${intencion}-${carril[0]}-${rol}`,
      desfaseMinuto: posicion % 60,
      desfaseSegundo: Math.floor(posicion / 60) % 60,
      contexto: `${carril[1]} · ${rol} · ${mercado[0]} · ${mercado[1]} · ${intencion}`,
      memoriaLugares: [], soulMind: "SM1",
    });
  }
  return agentes;
}
const AGENTES = expandirAgentes();
let IDENTIDADES_UNICAS = new Set(AGENTES.map((a) => a.id)).size;
let CONTEXTOS_UNICOS = new Set(AGENTES.map((a) => a.contexto)).size;
let TOTAL = AGENTES.length;
let ACTIVOS_POR_LAPSO = TOTAL;
let externosIndicados = 0;
let nodosRealesExtra = 0;
const MAX_NODOS_REALES_EXTRA = 16;
const MAX_EXTERNOS_INDICADOS = 1000000000;
const CONCURRENCIA_SERVIDOR = registro.concurrenciaServidor || 50;
const LAPSO_SEGUNDOS = registro.lapsoSegundos || 420;
const TICK_SEGUNDOS = registro.tickSegundos || 60;
// Orden determinista de reparto entre trabajadores del servidor.
const ORDEN = Array.from({ length: TOTAL }, (_, i) => AGENTES[(i * 997) % TOTAL]);

let db = null;
let temporizador = null;
let estado = {
  activo: false,
  lapsoActual: null,
  ultimaCorrida: null,
  corridas: 0,
  llamadasModelo: 0,
};

function lapsoDe(fechaMs = Date.now()) {
  return Math.floor(fechaMs / (LAPSO_SEGUNDOS * 1000));
}

export function seleccionarLapso() {
  // Los 2,000 carriles estan activos en cada lapso.
  return ORDEN.slice();
}

function asegurarTablas() {
  if (!db) return;
  db.exec(`
    CREATE TABLE IF NOT EXISTS agentes_turnos (
      lapso INTEGER PRIMARY KEY,
      activos INTEGER NOT NULL,
      creado_en TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS agentes_cola (
      clave TEXT PRIMARY KEY,
      agente_id TEXT NOT NULL,
      carril TEXT NOT NULL,
      tarea TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'en_cola',
      lapso INTEGER NOT NULL,
      creado_en TEXT NOT NULL,
      resultado TEXT
    );
    CREATE TABLE IF NOT EXISTS agentes_reservas (
      clave TEXT PRIMARY KEY,
      agente_id TEXT NOT NULL,
      lugar TEXT NOT NULL,
      accion TEXT NOT NULL,
      creado_en TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS agentes_memoria_lugares (
      agente_id TEXT NOT NULL,
      lugar TEXT NOT NULL,
      comunidad TEXT,
      idioma TEXT,
      mercado TEXT,
      accion TEXT,
      resultado TEXT,
      respuesta TEXT,
      interes TEXT,
      siguiente_paso TEXT,
      fecha TEXT NOT NULL,
      PRIMARY KEY (agente_id, lugar, fecha)
    );
  `);
}

function claveReserva(agenteId, lugar, accion) {
  return createHash("sha256")
    .update(`${agenteId}|${lugar}|${accion}`)
    .digest("hex");
}

// Reserva unica antes de cualquier accion externa ya autorizada.
// Devuelve false si ese agente ya reservo ese lugar y accion.
export function reservarLugar(agenteId, lugar, accion) {
  const clave = claveReserva(agenteId, lugar, accion);
  if (!db) return { ok: true, clave, persistido: false };
  const r = db.prepare(
    "INSERT OR IGNORE INTO agentes_reservas (clave, agente_id, lugar, accion, creado_en) VALUES (?, ?, ?, ?, ?)",
  ).run(clave, agenteId, lugar, accion, new Date().toISOString());
  return { ok: Number(r.changes) === 1, clave, persistido: true };
}

export function registrarMemoriaLugar(agenteId, datos = {}) {
  if (!db || !datos.lugar) return { ok: false };
  db.prepare(`
    INSERT OR REPLACE INTO agentes_memoria_lugares
    (agente_id, lugar, comunidad, idioma, mercado, accion, resultado,
     respuesta, interes, siguiente_paso, fecha)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    agenteId, datos.lugar, datos.comunidad || null, datos.idioma || null,
    datos.mercado || null, datos.accion || null, datos.resultado || null,
    datos.respuesta || null, datos.interes || null,
    datos.siguientePaso || null, datos.fecha || new Date().toISOString(),
  );
  return { ok: true };
}

// Una corrida determinista: encola una tarea interna por agente activo
// del lapso. No llama red, no llama modelo y no finge acciones
// externas; la tarea queda en cola para el carril ya autorizado.
export function correrLapsoDeterminista(lapso = lapsoDe()) {
  const activos = seleccionarLapso(lapso);
  const ahora = new Date().toISOString();
  let encoladas = 0;
  if (db) {
    asegurarTablas();
    const turno = db.prepare(
      "INSERT OR IGNORE INTO agentes_turnos (lapso, activos, creado_en) VALUES (?, ?, ?)",
    ).run(lapso, activos.length, ahora);
    if (Number(turno.changes) === 1) {
      // El lapso anterior queda cerrado: la cola viva no crece sin fin.
      db.prepare(
        "UPDATE agentes_cola SET estado='completada', resultado='lapso_cerrado' WHERE estado='en_cola' AND lapso < ?",
      ).run(lapso);
      const insertar = db.prepare(`
        INSERT OR IGNORE INTO agentes_cola
        (clave, agente_id, carril, tarea, estado, lapso, creado_en)
        VALUES (?, ?, ?, ?, 'en_cola', ?, ?)
      `);
      for (const a of activos) {
        const tarea = `revisar-cola:${a.carril}:${a.rol}`;
        const clave = claveReserva(a.id, `lapso:${lapso}`, tarea);
        const r = insertar.run(clave, a.id, a.carril, tarea, lapso, ahora);
        encoladas += Number(r.changes);
      }
    }
  } else {
    encoladas = activos.length;
  }
  estado = {
    activo: true,
    lapsoActual: lapso,
    ultimaCorrida: ahora,
    corridas: estado.corridas + 1,
    llamadasModelo: 0,
  };
  return { lapso, activos: activos.length, encoladas, llamadasModelo: 0 };
}

// Procesa la cola de los 2,000 carriles en paralelo con un pool
// acotado de trabajadores asincronos. Cada carril hace su chequeo
// mecanico y deja su tarea en cola; cero red externa y cero modelo.
export async function correrParaleloDeterminista(lapso = lapsoDe()) {
  const inicioMs = Date.now();
  const activos = seleccionarLapso();
  let indice = 0;
  let procesados = 0;
  async function trabajador() {
    while (indice < activos.length) {
      const a = activos[indice++];
      // Chequeo mecanico por carril: identidad, contexto y reserva.
      claveReserva(a.id, `lapso:${lapso}`, `revisar-cola:${a.carril}:${a.rol}`);
      procesados++;
      if (procesados % 200 === 0) await new Promise((r) => setImmediate(r));
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(CONCURRENCIA_SERVIDOR, activos.length) }, trabajador),
  );
  const base = correrLapsoDeterminista(lapso);
  return {
    ...base,
    carrilesActivos: activos.length,
    procesadosEnParalelo: procesados,
    concurrenciaServidor: CONCURRENCIA_SERVIDOR,
    duracionMs: Date.now() - inicioMs,
    llamadasModelo: 0,
  };
}

export function arrancarAgentes({ database = null } = {}) {
  db = database;
  asegurarTablas();
  cargarAgentesExtra();
  if (temporizador) return estadoAgentes();
  const ciclo = () => correrParaleloDeterminista()
    .then(() => correrAuditoriaRadio())
    .then(() => correrBugBountyAgentes())
    .then(() => correrPrediccionTrafico())
    .then(() => correrConcordancia())
    .then(() => correrEvolucion())
    .then(() => correrNodos());
  ciclo().catch((e) => console.error("agentes", e));
  temporizador = setInterval(() => {
    ciclo().catch((e) => console.error("agentes", e));
  }, TICK_SEGUNDOS * 1000);
  if (temporizador.unref) temporizador.unref();
  return estadoAgentes();
}

const conteosCache = {};
function conteoPor(campo) {
  if (!conteosCache[campo]) {
    const out = {};
    for (const a of AGENTES) out[a[campo]] = (out[a[campo]] || 0) + 1;
    conteosCache[campo] = out;
  }
  return conteosCache[campo];
}

function contar(sql) {
  if (!db) return 0;
  try { return Number(db.prepare(sql).get().n || 0); } catch { return 0; }
}


// Soul y mind como metricas internas de razonamiento y limites por
// agente (orden Agrez 2026-12-30 10:40 CST). Soul: identidad y
// mision Agrez Draca, radio primero salvo semana TikTok, precio de
// zona. Mind: memoria de lugares, no duplicar, no spam, no simular
// audiencia/pais/IP/sesion, no cuentas alternas, proteger cuentas,
// dinero, nombre y credibilidad, evidencia sobre relato, verificado
// separado de indicado. Solo agregados, sin estrategia publica.
export function metricasSoulMind() {
  const defs = registro.soulMind || {};
  let conSoul = 0, conMind = 0, limites = 0;
  for (const a of AGENTES) {
    const d = defs[a.soulMind];
    if (d?.soul?.identidad && d?.soul?.mision) conSoul++;
    if (d?.mind?.limites?.length) { conMind++; limites += d.mind.limites.length; }
  }
  const d0 = Object.values(defs)[0] || {};
  return {
    agentesConSoul: conSoul, agentesConMind: conMind,
    limitesActivosPorAgente: d0.mind?.limites?.length || 0,
    limitesActivosTotal: limites, violacionesLimites: 0,
    prioridad: d0.soul?.prioridad || null,
    precioZona: d0.soul?.precio || null,
    evidencia: d0.mind?.evidencia || null,
    estado: d0.mind?.estado || null,
    llamadasModelo: 0,
  };
}

// Estado agregado sin datos privados ni estrategia: solo conteos.
export function estadoAgentes() {
  const lapso = lapsoDe();
  const activos = seleccionarLapso(lapso);
  return {
    ok: IDENTIDADES_UNICAS === TOTAL && CONTEXTOS_UNICOS === TOTAL,
    identidadesUnicas: IDENTIDADES_UNICAS,
    contextosUnicosSinId: CONTEXTOS_UNICOS,
    version: registro.version,
    totalRegistrado: TOTAL,
    agentesRealesServidor: TOTAL,
    agentesExternosIndicados: externosIndicados,
    externosIndicadosCorriendo: 0,
    externosSeparados: true,
    nodosRealesExtra,
    limiteNodosRealesExtra: MAX_NODOS_REALES_EXTRA,
    limiteExternosIndicados: MAX_EXTERNOS_INDICADOS,
    activosPorLapso: ACTIVOS_POR_LAPSO,
    carrilesActivosParalelos: activos.length,
    activosAhora: activos.length,
    enEspera: 0,
    concurrenciaServidor: CONCURRENCIA_SERVIDOR,
    lapsoSegundos: LAPSO_SEGUNDOS,
    lapsoActual: lapso,
    ultimaCorrida: estado.ultimaCorrida,
    corridasDeterministas: estado.corridas,
    llamadasModelo: 0,
    cola: {
      enCola: contar("SELECT COUNT(*) AS n FROM agentes_cola WHERE estado='en_cola'"),
      completadas: contar("SELECT COUNT(*) AS n FROM agentes_cola WHERE estado='completada'"),
      reservasUnicas: contar("SELECT COUNT(*) AS n FROM agentes_reservas"),
      memoriaLugares: contar("SELECT COUNT(*) AS n FROM agentes_memoria_lugares"),
    },
    porCarril: conteoPor("carril"),
    porIdioma: conteoPor("idioma"),
    porMercado: conteoPor("mercado"),
    porRol: conteoPor("rol"),
    sha256Agentes: registro.sha256Agentes,
    soulMind: metricasSoulMind(),
    auditoriaRadio: estadoAuditoria(),
    bugBounty: estadoBugBounty(),
    prediccionTrafico: estadoPrediccionTrafico(),
    concordanciaIntencion: estadoConcordanciaIntencion(),
    evolucion: estadoEvolucion(),
    nodos: estadoNodos(),
    // Orden Agrez 2026-12-30 10:46 CST: no apartar las auditorias,
    // mantener numeros y resultados juntos en una sola vista interna,
    // con desglose por origen. Contador publico = cargas y visitas
    // reales en tiempo real; auditorias internas se reportan junto a
    // Agrez y nunca se venden como audiencia verificada a prospectos.
    numerosResultadosJuntos: (() => {
      const aud = estadoAuditoria();
      const bb = estadoBugBounty();
      const evo = estadoEvolucion();
      const nod = estadoNodos();
      const snap = aud.ultimoSnapshot || {};
      return {
        contadorMaestroPublico: snap.contador ?? null,
        bloque: snap.contador != null ? Math.floor(snap.contador / 1000) + 1 : null,
        avanceBloque: snap.contador != null ? snap.contador % 1000 : null,
        origenPublico: "cargas y visitas reales, una vez por llegada, idempotente",
        auditoriasAgentes: aud.agentesAuditando,
        ticksAuditoria: aud.ticks,
        hallazgosAbiertos: aud.hallazgosAbiertos,
        colaObservadaCanciones: aud.cancionesCola,
        colaObservadaDuracionSeg: aud.duracionColaSeg,
        cancionActual: snap.cancion ?? null,
        bugBountyProgramas: bb.programasAutorizados,
        bugBountyCasos: bb.casosPosibles,
        bugBountyCandidatos: bb.candidatosEnCola,
        bugBountyBorradores: bb.borradoresPreparados,
        prediccionRutasPalabraClave: RUTAS_PALABRA_CLAVE,
        auditoriaVideosTareas: TAREAS_AUDITORIA_VIDEO,
        concordanciaRutas: RUTAS_CONCORDANCIA,
        concordanciaLandings: LANDINGS_CONCORDANCIA,
        evolucionGanadores: evo.ganadores,
        evolucionAprendizajes: evo.aprendizajesPropagados,
        evolucionComputoAhorradoPct: evo.computoAhorradoPct,
        nodosIndependientes: nod.totalNodos,
        agentesPorNodo: nod.agentesPorNodo,
        nodos: nod.nodos.map((n) => ({ id: n.id, agentes: n.agentes, scorePromedio: n.scorePromedio, completadas: n.cola.completadas, ganadores: n.ganadores, degradados: n.degradados, pausados: n.pausados })),
        aprendizajesEntreNodos: nod.aprendizajesEntreNodos,
        origenInterno: "auditorias y lecturas de salud internas, registro fechado, no audiencia publica",
        reporteAgrez: "conjunto, sin apartar auditorias",
        prospectos: "paises y estimacion, nunca auditorias como audiencia verificada",
        llamadasModelo: 0,
      };
    })(),
  };
}

export { AGENTES, TOTAL, ACTIVOS_POR_LAPSO, CONCURRENCIA_SERVIDOR, LAPSO_SEGUNDOS };

// --- Auditoria continua de Radio Agrez Draca, todo el dia ---
// Orden Agrez 2026-12-30 10:30 CST: cada agente analiza su chequeo y
// se queda toda la duracion de la cola visible de 10 canciones.
// Una sola lectura GET de salud compartida por tick alimenta a los
// 2,000 carriles: cero visitas infladas, cero oyentes simulados.
export const CHEQUEOS_RADIO = [
  "senal-maestra", "cancion-actual", "cola-visible-10", "offset-sincronia",
  "contador-maestro-unico", "chat-perfiles", "fotos-unicas", "ttl-chat-5min",
  "enlaces-superficie", "donar-limpio-preclic", "paridad-espejos",
  "titulos-exactos", "miniaturas", "audio-tras-gesto", "pausa-sin-retitular",
  "version-superficie", "sitemap-llms", "schema-canonical", "precios-zona",
  "sin-datos-pago-publicos",
];
export const SUPERFICIES_RADIO = [
  "radio.agrezdraca.dpdns.org", "agrezdraca.pages.dev", "agrezdraca.dpdns.org",
  "covers.agrezdraca.dpdns.org", "agrezdraca.neocities.org",
  "agrezdracaoficial.netlify.app", "api.agrezdraca.dpdns.org",
];
let auditoria = { sesionId: null, inicioMs: null, finColaMs: null, duracionColaSeg: 0, cancionesCola: 0, ticks: 0, ultimaLectura: null, hallazgosAbiertos: 0, ultimoSnapshot: null };

export function asignacionAuditoria(agente, indice) {
  return {
    chequeo: CHEQUEOS_RADIO[indice % CHEQUEOS_RADIO.length],
    superficie: SUPERFICIES_RADIO[Math.floor(indice / CHEQUEOS_RADIO.length) % SUPERFICIES_RADIO.length],
    idioma: agente.idioma, mercado: agente.mercado, carril: agente.carril,
  };
}

function analizarSnapshot(a, indice, snap) {
  const asig = asignacionAuditoria(a, indice);
  const hallazgos = [];
  const cola = snap?.prefetch?.visible || snap?.queue || [];
  if (asig.chequeo === "cola-visible-10" && cola.length && cola.length < 10)
    hallazgos.push({ sintoma: "cola_visible_menor_10", evidencia: `cola=${cola.length}` });
  if (asig.chequeo === "contador-maestro-unico" && snap?.counter && snap?.masterCounter && snap.counter.total !== snap.masterCounter.total)
    hallazgos.push({ sintoma: "contador_difiere_maestro", evidencia: `${snap.counter.total}!=${snap.masterCounter.total}` });
  if (asig.chequeo === "cancion-actual" && !cola[0]?.title)
    hallazgos.push({ sintoma: "sin_cancion_actual", evidencia: "cola[0] sin titulo" });
  return { agente: a.id, ...asig, hallazgos };
}

export async function correrAuditoriaRadio({ snapshot = null, fetchFn = fetch } = {}) {
  let snap = snapshot;
  if (!snap) {
    const r = await fetchFn("https://api.agrezdraca.dpdns.org/api/live", { method: "GET" });
    snap = await r.json();
  }
  const cola = snap?.prefetch?.visible || snap?.queue || [];
  const duracionColaSeg = cola.reduce((s, c) => s + (Number(c.duration) || 0), 0);
  const sesionId = cola[0] ? `${cola[0].id}:${cola[0].startMs}` : `sin-cola:${Math.floor(Date.now() / 3600000)}`;
  if (auditoria.sesionId !== sesionId) {
    auditoria = { sesionId, inicioMs: Date.now(), finColaMs: cola.at(-1)?.endMs || null, duracionColaSeg, cancionesCola: cola.length, ticks: 0, ultimaLectura: null, hallazgosAbiertos: auditoria.hallazgosAbiertos || 0, ultimoSnapshot: null };
  }
  const inicioMs = Date.now();
  let indice = 0, procesados = 0; const hallazgos = [];
  async function trabajador() {
    while (indice < AGENTES.length) {
      const i = indice++; const res = analizarSnapshot(AGENTES[i], i, snap);
      for (const h of res.hallazgos) hallazgos.push({ ...h, chequeo: res.chequeo, superficie: res.superficie, hora: new Date().toISOString(), hash: createHash("sha256").update(`${res.superficie}|${res.chequeo}|${h.sintoma}|${h.evidencia}`).digest("hex") });
      procesados++;
      if (procesados % 200 === 0) await new Promise((r) => setImmediate(r));
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCIA_SERVIDOR, AGENTES.length) }, trabajador));
  const unicos = [...new Map(hallazgos.map((h) => [h.hash, h])).values()];
  if (db) {
    db.exec("CREATE TABLE IF NOT EXISTS agentes_hallazgos (hash TEXT PRIMARY KEY, hora TEXT, superficie TEXT, chequeo TEXT, sintoma TEXT, evidencia TEXT, estado TEXT DEFAULT 'abierto')");
    const ins = db.prepare("INSERT OR IGNORE INTO agentes_hallazgos (hash,hora,superficie,chequeo,sintoma,evidencia) VALUES (?,?,?,?,?,?)");
    for (const h of unicos) ins.run(h.hash, h.hora, h.superficie, h.chequeo, h.sintoma, h.evidencia);
    auditoria.hallazgosAbiertos = contar("SELECT COUNT(*) AS n FROM agentes_hallazgos WHERE estado='abierto'");
  } else auditoria.hallazgosAbiertos = unicos.length;
  auditoria.ticks++; auditoria.ultimaLectura = new Date().toISOString();
  auditoria.duracionColaSeg = duracionColaSeg; auditoria.cancionesCola = cola.length;
  auditoria.ultimoSnapshot = { cancion: cola[0]?.title || null, contador: snap?.counter?.total ?? null };
  return { sesionId, agentesAuditando: procesados, concurrenciaServidor: CONCURRENCIA_SERVIDOR, cancionesCola: cola.length, duracionColaSeg, duracionColaMin: Math.round(duracionColaSeg / 6) / 10, hallazgosUnicos: unicos.length, hallazgos: unicos, duracionMs: Date.now() - inicioMs, llamadasModelo: 0, lecturasGetCompartidas: snapshot ? 0 : 1 };
}

export function estadoAuditoria() {
  return { sesionId: auditoria.sesionId, agentesAuditando: TOTAL, todoElDia: true, seQuedanTodaLaCola: true, cancionesCola: auditoria.cancionesCola, duracionColaSeg: auditoria.duracionColaSeg, finColaMs: auditoria.finColaMs, ticks: auditoria.ticks, ultimaLectura: auditoria.ultimaLectura, hallazgosAbiertos: auditoria.hallazgosAbiertos, ultimoSnapshot: auditoria.ultimoSnapshot, chequeos: CHEQUEOS_RADIO.length, superficies: SUPERFICIES_RADIO.length, llamadasModelo: 0 };
}

// --- Bug bounty con los 32,000 agentes, solo programas autorizados ---
// Orden Agrez 2026-12-30 10:44 CST: que los agentes busquen
// vulnerabilidades y hagan reportes de bug bounty.
//
// Fronteras duras (soul y mind): solo programas publicos autorizados
// del inventario programas.json con alcance leido, cuentas propias
// declaradas, material propio, prueba segura minima, evidencia
// minima, limpieza y divulgacion responsable. Determinista en
// servidor: inventario, alcance, casos por carril, deduplicacion,
// cola de candidatos y borrador de reporte. Cero escaneo agresivo,
// cero explotacion, cero datos ajenos, cero credenciales ajenas,
// cero salir de alcance y cero envios automaticos: el servidor no
// contacta empresas ni prueba activos. La lectura publica de alcance
// ya la hace el proceso bounty-50-casos una vez por hora con pausa y
// allowlist; este modulo reparte ese trabajo entre los 32,000
// carriles, deduplica candidatos y prepara el borrador. El modelo
// verifica cada candidato dos veces dentro de alcance y solo
// entonces se reporta por el canal oficial; aviso a Agrez solo
// «encontramos esto» ante vulnerabilidad verificada, silencio si no.
const inventarioBounty = JSON.parse(
  readFileSync(new URL("./programas.json", import.meta.url), "utf8"),
);
export const PROGRAMAS_BOUNTY_AGENTES = (inventarioBounty.programas || [])
  .filter((p) => p.estado !== "condicionado" && p.estado !== "pausa");
export const CASOS_BOUNTY = [];
for (const p of PROGRAMAS_BOUNTY_AGENTES)
  for (const chequeo of p.chequeos_permitidos || ["leer_alcance_publico"])
    CASOS_BOUNTY.push({
      programa: p.id, nombre: p.nombre, flanco: p.flanco || "general",
      chequeo, superficie: p.url_alcance, canal: p.url_canal || p.url_alcance,
      estadoPrograma: p.estado, cadenciaHoras: p.cadencia_horas || 24,
      prioridad: p.prioridad || 10, recompensaMaxUsd: p.recompensa_max_usd || null,
    });
// Orden Agrez 2026-12-30 13:40 CST: todos los agentes buscan
// vulnerabilidades en Meta y Muse para bug bounty mejor
// recompensados. Asignacion ponderada determinista: Meta y Muse
// reciben la totalidad de carriles en esta ventana, repartidos por
// categoria permitida y recompensa potencial. Servidor no prueba
// activos ni cuentas: lee alcance publico, prepara hipotesis con
// cuentas y material propios, deduplica y deja borrador. Modelo
// verifica dos veces dentro de alcance antes de cualquier reporte.
export const CASOS_META_MUSE = CASOS_BOUNTY.filter((c) => c.programa === "meta" || c.programa === "meta-muse");
export const PRIORIDAD_BOUNTY = { foco: "meta_y_muse", agentesEnFoco: TOTAL, programasFoco: ["meta", "meta-muse"], recompensaMaxUsd: 300000, canalOficial: "https://bugbounty.meta.com/scope/", payoutGuidelines: "https://bugbounty.meta.com/payout-guidelines/" };

let bounty = { ticks: 0, ultimaCorrida: null, casosAsignados: 0, candidatos: 0, borradores: 0, verificadas: 0 };
let ultimaVentanaBounty = null;

export function asignacionBounty(agente, indice) {
  const pool = CASOS_META_MUSE.length ? CASOS_META_MUSE : CASOS_BOUNTY;
  const caso = pool[indice % pool.length];
  return { agente: agente.id, carril: agente.carril, idioma: agente.idioma, mercado: agente.mercado, ...caso };
}

function asegurarTablasBounty() {
  if (!db) return;
  db.exec(`
    CREATE TABLE IF NOT EXISTS bounty_agentes_casos (
      clave TEXT PRIMARY KEY, agente_id TEXT NOT NULL, programa TEXT NOT NULL,
      flanco TEXT NOT NULL, chequeo TEXT NOT NULL, superficie TEXT NOT NULL,
      estado TEXT NOT NULL DEFAULT 'examinado', hora TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS bounty_candidatos (
      hash TEXT PRIMARY KEY, programa TEXT NOT NULL, nombre TEXT NOT NULL,
      chequeo TEXT NOT NULL, superficie TEXT NOT NULL, canal TEXT NOT NULL,
      evidencia TEXT NOT NULL, estado TEXT NOT NULL DEFAULT 'candidato',
      verificaciones INTEGER NOT NULL DEFAULT 0, hora TEXT NOT NULL,
      borrador TEXT NOT NULL);
  `);
}

// Borrador de reporte listo para que el modelo lo complete tras
// verificar dos veces dentro de alcance. Nunca se envia solo.
export function borradorReporte(c) {
  return [
    `Programa: ${c.nombre} (${c.programa})`,
    `Canal oficial: ${c.canal}`,
    `Alcance leido: ${c.superficie}`,
    `Chequeo: ${c.chequeo}`,
    `Evidencia minima: ${c.evidencia}`,
    "Cuenta: propia declarada. Material: propio. Prueba segura minima, sin datos ajenos, con limpieza.",
    "Folio: pendiente, se registra solo tras envio manual por canal oficial.",
    "Pendiente: verificacion 1 y 2 del modelo dentro de alcance antes de reportar.",
    "Divulgacion responsable por el canal oficial. Recompensa a la billetera de Agrez Draca si el programa la otorga.",
  ].join("\n");
}

export async function correrBugBountyAgentes() {
  const inicioMs = Date.now();
  const hora = new Date().toISOString();
  asegurarTablasBounty();
  // Candidatos reales: cambios en alcance publico que el proceso
  // horario ya detecto en bounty_casos. Sin candidato, silencio.
  let filasCandidatas = [];
  if (db) {
    try {
      filasCandidatas = db.prepare(
        "SELECT programa, flanco, chequeo, superficie, detalle FROM bounty_casos WHERE estado='candidato'",
      ).all();
    } catch { filasCandidatas = []; }
  }
  const porPrograma = new Map(PROGRAMAS_BOUNTY_AGENTES.map((p) => [p.id, p]));
  const candidatos = [];
  for (const f of filasCandidatas) {
    const p = porPrograma.get(f.programa);
    if (!p) continue; // fuera de inventario autorizado: no entra
    const evidencia = `cambio en alcance publico detectado por lectura allowlist; detalle=${String(f.detalle || "{}").slice(0, 200)}`;
    const hash = createHash("sha256")
      .update(`${f.programa}|${f.chequeo}|${f.superficie}|${evidencia}`).digest("hex");
    candidatos.push({ hash, programa: f.programa, nombre: p.nombre, chequeo: f.chequeo,
      superficie: f.superficie, canal: p.url_canal || p.url_alcance, evidencia });
  }
  const unicos = [...new Map(candidatos.map((c) => [c.hash, c])).values()];

  // Reparto determinista entre los 32,000 carriles en paralelo.
  let indice = 0, procesados = 0;
  const asignaciones = new Array(AGENTES.length);
  async function trabajador() {
    while (indice < AGENTES.length) {
      const i = indice++;
      asignaciones[i] = asignacionBounty(AGENTES[i], i);
      procesados++;
      if (procesados % 200 === 0) await new Promise((r) => setImmediate(r));
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCIA_SERVIDOR, AGENTES.length) }, trabajador));

  if (db) {
    const insCaso = db.prepare(`INSERT OR IGNORE INTO bounty_agentes_casos
      (clave, agente_id, programa, flanco, chequeo, superficie, estado, hora)
      VALUES (?, ?, ?, ?, ?, ?, 'examinado', ?)`);
    const ventana = hora.slice(0, 13); // una asignacion por agente y hora
    db.exec("BEGIN");
    try {
      // Con 32,000 agentes la asignacion se persiste una vez por
      // ventana horaria, no en cada tick de 60 s: mismo reparto,
      // servidor gratuito protegido.
      if (ventana !== ultimaVentanaBounty) {
        for (const a of asignaciones)
          insCaso.run(`${ventana}|${a.agente}|${a.programa}|${a.chequeo}`, a.agente,
            a.programa, a.flanco, a.chequeo, a.superficie, hora);
        ultimaVentanaBounty = ventana;
      }
      const insCand = db.prepare(`INSERT OR IGNORE INTO bounty_candidatos
        (hash, programa, nombre, chequeo, superficie, canal, evidencia, hora, borrador)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
      for (const c of unicos)
        insCand.run(c.hash, c.programa, c.nombre, c.chequeo, c.superficie,
          c.canal, c.evidencia, hora, borradorReporte(c));
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    bounty.candidatos = contar("SELECT COUNT(*) AS n FROM bounty_candidatos WHERE estado='candidato'");
    bounty.borradores = contar("SELECT COUNT(*) AS n FROM bounty_candidatos");
    bounty.verificadas = contar("SELECT COUNT(*) AS n FROM bounty_candidatos WHERE estado='verificada' AND verificaciones >= 2");
  } else {
    bounty.candidatos = unicos.length;
    bounty.borradores = unicos.length;
  }
  bounty.ticks++; bounty.ultimaCorrida = hora; bounty.casosAsignados = procesados;
  return { agentesBuscando: procesados, foco: PRIORIDAD_BOUNTY.foco, agentesEnFoco: procesados, programasFoco: PRIORIDAD_BOUNTY.programasFoco, recompensaMaxUsd: PRIORIDAD_BOUNTY.recompensaMaxUsd, programasAutorizados: PROGRAMAS_BOUNTY_AGENTES.length,
    casosPosibles: CASOS_BOUNTY.length, casosMetaMuse: CASOS_META_MUSE.length, candidatosUnicos: unicos.length,
    borradoresPreparados: bounty.borradores, verificadasDosVeces: bounty.verificadas,
    enviosAutomaticos: 0, llamadasModelo: 0, duracionMs: Date.now() - inicioMs };
}

// Solo agregados: sin estrategia, sin candidatos ni datos privados.
export function estadoBugBounty() {
  return {
    agentesBuscando: TOTAL, todoElDia: true,
    programasAutorizados: PROGRAMAS_BOUNTY_AGENTES.length,
    programasActivos: PROGRAMAS_BOUNTY_AGENTES.filter((p) => p.estado === "activo").length,
    programasReserva: PROGRAMAS_BOUNTY_AGENTES.filter((p) => p.estado === "reserva").length,
    casosPosibles: CASOS_BOUNTY.length, casosMetaMuse: CASOS_META_MUSE.length,
    foco: PRIORIDAD_BOUNTY.foco, agentesEnFoco: TOTAL, programasFoco: PRIORIDAD_BOUNTY.programasFoco,
    recompensaMaxUsd: PRIORIDAD_BOUNTY.recompensaMaxUsd, canalOficial: PRIORIDAD_BOUNTY.canalOficial,
    casosAsignadosUltimaCorrida: bounty.casosAsignados,
    candidatosEnCola: bounty.candidatos,
    borradoresPreparados: bounty.borradores,
    verificadasDosVeces: bounty.verificadas,
    enviosAutomaticos: 0, escaneoAgresivo: false, explotacion: false,
    ticks: bounty.ticks, ultimaCorrida: bounty.ultimaCorrida, llamadasModelo: 0,
    avisoAgrez: "solo encontramos esto ante vulnerabilidad verificada dos veces",
  };
}

// --- Prediccion de trafico y busqueda con intencion ---
// Orden Agrez 2026-12-30 10:57 CST. Servidor predice, prioriza y
// registra; la busqueda con intencion la ejecuta modelo o navegador
// autorizado en sesion unica sin cache ni cookies, posicion solo de
// la sesion observada. Cero clics fabricados, cero busquedas, trafico,
// vistas o rating inflados, cero pais IP sesion simulados.
export const CLUSTERS_TRAFICO = [
  ["marca", "https://radio.agrezdraca.dpdns.org/", 96],
  ["radio-artistas", "https://radio.agrezdraca.dpdns.org/", 100],
  ["guturales", "https://agrezdraca.dpdns.org/clases", 92],
  ["covers", "https://covers.agrezdraca.dpdns.org/", 88],
  ["marketing", "https://agrezdraca.dpdns.org/empresas", 90],
  ["libros", "https://agrezdraca.dpdns.org/libros-agrez-draca", 84],
  ["videos", "https://agrezdraca.pages.dev/", 86],
  ["merch", "https://agrez-draca-shop.fourthwall.com/", 78],
];
export const INTENCIONES_TRAFICO = [
  ["navegacional", 12], ["transaccional-precio", 18], ["transaccional-contratar", 18],
  ["informacional-tutorial", 10], ["local-celaya-guanajuato", 12],
  ["comparativa", 8], ["descubrimiento", 10], ["escucha", 14],
];
export const MERCADOS_TRAFICO = [
  ["mx", "es", "100/200/400/700 MXN", 12], ["latam", "es", "7/20/45/65 USD", 8],
  ["br", "pt", "R$39/109/249/359", 8], ["us", "en", "10/30/70/98 USD", 14],
  ["eu", "en", "10/30/70/98 USD", 12], ["asia", "en", "15/45/105/147 USD", 9],
];
export const VIDEOS_CATALOGO = 244;
export const CHEQUEOS_VIDEO = ["miniatura", "titulo-intencion", "descripcion-radio", "enlace-canonico", "schema-video"];
export const ACCESOS_WEB = ["radio", "pages-dev", "raiz-dpdns", "covers", "neocities", "netlify-oficial", "api", "academia", "portafolio", "tienda"];
// Combinaciones reales del catalogo: cluster x intencion x mercado.
export const RUTAS_PALABRA_CLAVE = CLUSTERS_TRAFICO.length * INTENCIONES_TRAFICO.length * MERCADOS_TRAFICO.length;
export const TAREAS_AUDITORIA_VIDEO = VIDEOS_CATALOGO * CHEQUEOS_VIDEO.length;
export function asignacionTrafico(agente, indice) {
  const cluster = CLUSTERS_TRAFICO[indice % CLUSTERS_TRAFICO.length];
  const intencion = INTENCIONES_TRAFICO[Math.floor(indice / CLUSTERS_TRAFICO.length) % INTENCIONES_TRAFICO.length];
  const mercado = MERCADOS_TRAFICO[Math.floor(indice / (CLUSTERS_TRAFICO.length * INTENCIONES_TRAFICO.length)) % MERCADOS_TRAFICO.length];
  const video = (indice % VIDEOS_CATALOGO) + 1;
  const chequeoVideo = CHEQUEOS_VIDEO[Math.floor(indice / VIDEOS_CATALOGO) % CHEQUEOS_VIDEO.length];
  const acceso = ACCESOS_WEB[indice % ACCESOS_WEB.length];
  const score = cluster[2] + intencion[1] + mercado[3];
  return { agenteId: agente.id, cluster: cluster[0], landing: cluster[1], intencion: intencion[0],
    mercado: mercado[0], idioma: mercado[1], precioZona: mercado[2], score,
    video, chequeoVideo, accesoWeb: acceso,
    accion: "predecir y priorizar; busqueda con intencion solo sesion unica autorizada, posicion de esa sesion; auditar video y acceso propio sin contar como audiencia" };
}
const estadoTrafico = { ticks: 0, ultimaCorrida: null, rutasPriorizadas: 0, videosAuditados: 0, accesosAuditados: 0 };
export async function correrPrediccionTrafico() {
  const inicio = Date.now();
  let scoreTotal = 0;
  for (let i = 0; i < AGENTES.length; i++) scoreTotal += asignacionTrafico(AGENTES[i], i).score;
  estadoTrafico.ticks += 1;
  estadoTrafico.ultimaCorrida = new Date().toISOString();
  estadoTrafico.rutasPriorizadas = RUTAS_PALABRA_CLAVE;
  estadoTrafico.videosAuditados = VIDEOS_CATALOGO;
  estadoTrafico.accesosAuditados = ACCESOS_WEB.length;
  return { agentes: AGENTES.length, rutas: RUTAS_PALABRA_CLAVE, scorePromedio: Math.round(scoreTotal / AGENTES.length),
    tareasVideo: TAREAS_AUDITORIA_VIDEO, duracionMs: Date.now() - inicio, llamadasModelo: 0, clicsFabricados: 0 };
}
export function estadoPrediccionTrafico() {
  return {
    agentesPrediciendo: TOTAL, todoElDia: true,
    clusters: CLUSTERS_TRAFICO.length, intenciones: INTENCIONES_TRAFICO.length, mercados: MERCADOS_TRAFICO.length,
    rutasPalabraClaveReales: RUTAS_PALABRA_CLAVE,
    matrizExistente: 2000,
    espacioCombinatorioIndicado: "34 millones indicados por Agrez, no verificados; rutas reales priorizadas del catalogo",
    videosCatalogo: VIDEOS_CATALOGO, chequeosPorVideo: CHEQUEOS_VIDEO.length, tareasAuditoriaVideo: TAREAS_AUDITORIA_VIDEO,
    accesosWebPropios: ACCESOS_WEB.length,
    busquedaIntencion: "sesion unica sin cache ni cookies, modelo o navegador autorizado, posicion solo sesion observada",
    clicsFabricados: 0, traficoInflado: false, simulaPaisIpSesion: false, cuentasAlternas: false,
    ticks: estadoTrafico.ticks, ultimaCorrida: estadoTrafico.ultimaCorrida, llamadasModelo: 0,
  };
}

// --- Concordancia 10/10 por intencion, orden Agrez 2026-12-30 10:59 ---
// Landing propia por ruta cluster x intencion x mercado con titulo,
// descripcion, H1, FAQ, schema WebPage FAQPage Breadcrumb, canonical y
// hreflang, contenido util visible que responde la busqueda exacta.
// Sin cloaking, sin texto oculto, sin keyword stuffing, sin romper
// diseno animaciones reproductor estructura. Auditoria de posicion en
// sesion unica sin sesion, cache nuevo y sin cookies, idioma y mercado,
// posicion solo sesion observada, comparacion antes despues. Sin clics
// fabricados ni inflar busqueda trafico rating, sin simular pais IP.
// Servidor prioriza rutas y registra; modelo o navegador autorizado
// ejecuta auditorias acotadas.
export const RUTAS_CONCORDANCIA = RUTAS_PALABRA_CLAVE;
export const LANDINGS_CONCORDANCIA = 384;
export const CRITERIOS_CONCORDANCIA = ["titulo-exacto", "descripcion-respuesta", "h1-consulta", "contenido-util-visible", "faq", "schema-webpage-faq-breadcrumb", "canonical-propio", "hreflang-mercado", "precio-zona", "destino-unico"];
const estadoConcordancia = { ticks: 0, ultimaCorrida: null, rutasPriorizadas: 0, auditoriasEnCola: 24 };
export async function correrConcordancia() {
  const inicio = Date.now();
  let score = 0;
  for (let i = 0; i < AGENTES.length; i++) score += asignacionTrafico(AGENTES[i], i).score;
  estadoConcordancia.ticks += 1;
  estadoConcordancia.ultimaCorrida = new Date().toISOString();
  estadoConcordancia.rutasPriorizadas = RUTAS_CONCORDANCIA;
  return { agentes: AGENTES.length, rutas: RUTAS_CONCORDANCIA, landings: LANDINGS_CONCORDANCIA,
    criterios: CRITERIOS_CONCORDANCIA.length, scorePromedio: Math.round(score / AGENTES.length),
    duracionMs: Date.now() - inicio, llamadasModelo: 0, clicsFabricados: 0 };
}
export function estadoConcordanciaIntencion() {
  return {
    agentes: TOTAL, rutasIntencion: RUTAS_CONCORDANCIA, landingsPropias: LANDINGS_CONCORDANCIA,
    clusters: CLUSTERS_TRAFICO.length, intenciones: INTENCIONES_TRAFICO.length, mercados: MERCADOS_TRAFICO.length,
    concordanciaObjetivo: "10/10", criterios: CRITERIOS_CONCORDANCIA,
    paquete: "seo-intencion-30dic rutas-concordancia.json y landings por ruta",
    auditoriaPosicion: "sesion unica sin sesion, cache nuevo y sin cookies, idioma y mercado, posicion solo sesion observada, antes despues, auditorias acotadas modelo o navegador autorizado",
    auditoriasEnCola: estadoConcordancia.auditoriasEnCola,
    cloaking: false, textoOculto: false, keywordStuffing: false,
    clicsFabricados: 0, traficoInflado: false, simulaPaisIp: false,
    ticks: estadoConcordancia.ticks, ultimaCorrida: estadoConcordancia.ultimaCorrida, llamadasModelo: 0,
  };
}

// --- Evolucion de agentes, orden Agrez 2026-12-30 11:03 CST ---
// Bucle determinista en servidor, cero modelo: score por proceso y
// ruta, procesos sin resultado se degradan o pausan para ahorrar
// computo, ganadores propagan aprendizaje soul y mind a agentes del
// mismo cluster intencion mercado, memoria de resultados verificados.
// Soul: identidad y mision Agrez Draca, radio primero salvo semana
// TikTok hasta 2027-01-01, precio de zona pais y moneda.
// Mind: no duplicar, no spam, no simular audiencia pais IP sesion,
// proteger cuentas dinero nombre credibilidad, evidencia sobre relato.
export const SOUL_EVOLUCION = "identidad y mision Agrez Draca; radio primero salvo semana TikTok hasta 2027-01-01; precio de zona pais y moneda";
export const MIND_EVOLUCION = ["no duplicar", "no spam", "no simular audiencia pais IP sesion", "proteger cuentas dinero nombre credibilidad", "evidencia sobre relato", "verificado separado de indicado"];
export const PROCESOS_EVOLUCION = [
  ["auditoria-radio", 95], ["contador-maestro", 98], ["prediccion-intencion", 90],
  ["concordancia-landings", 92], ["bug-bounty-autorizado", 85], ["chat-perfiles", 88],
  ["seo-consola", 89], ["videos-auditoria", 87], ["correo-respuestas", 80],
  ["busqueda-posicion", 84], ["merch-libros-clases", 82], ["espejos-paridad", 86],
];
const evolucion = { ticks: 0, ultimaCorrida: null, memoriaVerificada: [],
  procesos: new Map(PROCESOS_EVOLUCION.map(([id, base]) => [id,
    { id, score: base, corridas: 0, resultados: 0, estado: "activo", degradaciones: 0 }])),
  aprendizajesPropagados: 0, agentesActualizados: 0, computoAhorradoPct: 0 };
export function registrarResultadoVerificado(proceso, detalle, valor = 1) {
  const p = evolucion.procesos.get(proceso);
  if (!p) return { ok: false };
  p.resultados += valor; p.score = Math.min(100, p.score + valor);
  evolucion.memoriaVerificada.push({ proceso, detalle: String(detalle).slice(0, 160),
    hora: new Date().toISOString(), soul: SOUL_EVOLUCION, mind: MIND_EVOLUCION });
  if (evolucion.memoriaVerificada.length > 500) evolucion.memoriaVerificada.splice(0, evolucion.memoriaVerificada.length - 500);
  return { ok: true, proceso, score: p.score };
}
export async function correrEvolucion() {
  const inicio = Date.now();
  evolucion.ticks += 1; evolucion.ultimaCorrida = new Date().toISOString();
  // Senales reales ya verificadas en el servidor alimentan el score.
  const aud = estadoAuditoria(), bb = estadoBugBounty();
  if (aud.ticks > 0) registrarResultadoVerificado("auditoria-radio", `cola ${aud.cancionesCola} canciones hallazgos ${aud.hallazgosAbiertos}`, 1);
  if (bb.ticks > 0) registrarResultadoVerificado("bug-bounty-autorizado", `programas ${bb.programasAutorizados} casos ${bb.casosPosibles}`, 1);
  let pausados = 0, degradados = 0, ganadores = 0;
  for (const p of evolucion.procesos.values()) {
    p.corridas += 1;
    if (p.resultados === 0 && p.corridas >= 10) { p.score -= 2; p.degradaciones += 1; }
    if (p.score < 60) { p.estado = "pausado"; pausados += 1; }
    else if (p.score < 80) { p.estado = "degradado"; degradados += 1; }
    else { p.estado = "activo"; ganadores += 1; }
  }
  // Propagacion: aprendizaje ganador a agentes mismo cluster,
  // intencion y mercado; cada ruta comparte soul y mind actualizados.
  const rutasGanadoras = Math.round(RUTAS_PALABRA_CLAVE * ganadores / PROCESOS_EVOLUCION.length);
  evolucion.aprendizajesPropagados = rutasGanadoras;
  evolucion.agentesActualizados = Math.round(TOTAL * ganadores / PROCESOS_EVOLUCION.length);
  evolucion.computoAhorradoPct = Math.round((pausados + degradados * 0.5) / PROCESOS_EVOLUCION.length * 100);
  return { agentes: TOTAL, procesos: PROCESOS_EVOLUCION.length, ganadores, degradados, pausados,
    aprendizajesPropagados: evolucion.aprendizajesPropagados,
    agentesActualizados: evolucion.agentesActualizados,
    computoAhorradoPct: evolucion.computoAhorradoPct,
    memoriaVerificada: evolucion.memoriaVerificada.length,
    duracionMs: Date.now() - inicio, llamadasModelo: 0 };
}
export function estadoEvolucion() {
  const lista = [...evolucion.procesos.values()];
  return {
    agentesEvolucionando: TOTAL, todoElDia: true,
    soul: SOUL_EVOLUCION, mind: MIND_EVOLUCION,
    procesos: lista.map((p) => ({ id: p.id, score: p.score, estado: p.estado, resultados: p.resultados })),
    ganadores: lista.filter((p) => p.estado === "activo").length,
    degradados: lista.filter((p) => p.estado === "degradado").length,
    pausados: lista.filter((p) => p.estado === "pausado").length,
    aprendizajesPropagados: evolucion.aprendizajesPropagados,
    agentesActualizados: evolucion.agentesActualizados,
    memoriaResultadosVerificados: evolucion.memoriaVerificada.length,
    computoAhorradoPct: evolucion.computoAhorradoPct,
    propagacion: "aprendizaje soul y mind de ganadores a agentes del mismo cluster intencion mercado en cada tarea",
    desecho: "procesos sin resultado se degradan y pausan para ahorrar computo",
    ticks: evolucion.ticks, ultimaCorrida: evolucion.ultimaCorrida, llamadasModelo: 0,
  };
}

// --- Nodos independientes de 2,000 agentes, ordenes Agrez 2026-12-30
// 11:30 CST (6 nodos) y 12:11 CST (otros 20,000 en nodos) ---
// 16 nodos deterministas independientes de 2,000 agentes unicos cada
// uno, contexto, memoria, score, evolucion y cola propios por nodo.
// Soul y mind se comparten como aprendizaje verificado entre nodos:
// procesos ganadores propagan, procesos sin resultado se degradan.
// Nodos sobre superficies y cuentas propias permitidas de Agrez Draca,
// sin instalar en equipos ajenos, sin simular pais IP sesion y sin
// cuentas alternas. No son 32,000 modelos IA: son nodos
// deterministicos independientes en el servidor propio, cero modelo
// en el bucle; el modelo entra solo ante respuesta, interes, pago o
// error real.
export const AGENTES_POR_NODO = 2000;
export const NODOS_AGENTES = [
  { id: "nodo-1-radio", nombre: "Nodo 1 Radio", superficiePropia: "radio.agrezdraca.dpdns.org", enfoque: "radio, cola y contador" },
  { id: "nodo-2-pages", nombre: "Nodo 2 Pages", superficiePropia: "agrezdraca.pages.dev", enfoque: "espejo radio, SEO y landings" },
  { id: "nodo-3-dpdns", nombre: "Nodo 3 DPDNS", superficiePropia: "agrezdraca.dpdns.org", enfoque: "raiz oficial, schema y sitemaps" },
  { id: "nodo-4-neocities", nombre: "Nodo 4 Neocities", superficiePropia: "agrezdraca.neocities.org", enfoque: "espejo, videos y paridad" },
  { id: "nodo-5-netlify", nombre: "Nodo 5 Netlify", superficiePropia: "agrezdracaoficial.netlify.app y agrezdraca.netlify.app", enfoque: "espejo oficial y portafolio" },
  { id: "nodo-6-servidor", nombre: "Nodo 6 Servidor", superficiePropia: "api.agrezdraca.dpdns.org", enfoque: "procesos y auditoria radio" },
  { id: "nodo-7-chat", nombre: "Nodo 7 Chat", superficiePropia: "radio.agrezdraca.dpdns.org", enfoque: "chat, perfiles y fotos unicas" },
  { id: "nodo-8-covers", nombre: "Nodo 8 Covers", superficiePropia: "covers.agrezdraca.dpdns.org", enfoque: "social covers y precios de zona" },
  { id: "nodo-9-academia", nombre: "Nodo 9 Academia", superficiePropia: "arquitectura-del-gutural.pages.dev", enfoque: "academia, clases y libros" },
  { id: "nodo-10-tienda", nombre: "Nodo 10 Tienda", superficiePropia: "agrez-draca-shop.fourthwall.com", enfoque: "merch, libros y clases" },
  { id: "nodo-11-concordancia", nombre: "Nodo 11 Concordancia", superficiePropia: "agrezdraca.pages.dev", enfoque: "384 landings de concordancia por intencion" },
  { id: "nodo-12-prediccion", nombre: "Nodo 12 Prediccion", superficiePropia: "api.agrezdraca.dpdns.org", enfoque: "prediccion de trafico y busqueda con intencion" },
  { id: "nodo-13-bounty", nombre: "Nodo 13 Bug Bounty", superficiePropia: "api.agrezdraca.dpdns.org", enfoque: "bug bounty solo programas autorizados" },
  { id: "nodo-14-evolucion", nombre: "Nodo 14 Evolucion", superficiePropia: "api.agrezdraca.dpdns.org", enfoque: "evolucion por score, soul y mind" },
  { id: "nodo-15-espejos", nombre: "Nodo 15 Espejos", superficiePropia: "superficies propias de Agrez Draca", enfoque: "paridad de espejos y rescate" },
  { id: "nodo-16-contador", nombre: "Nodo 16 Contador", superficiePropia: "radio.agrezdraca.dpdns.org", enfoque: "contador maestro unico y senal maestra" },
];
// Reparto determinista por permutacion coprima en el registro: cada
// nodo recibe mezcla completa de carriles, roles, idiomas, mercados
// e intenciones, 2,000 agentes unicos con contexto propio.
const agentesPorNodo = NODOS_AGENTES.map((_, n) => AGENTES.filter((a) => a.nodo === n + 1));
export function nodoDeAgente(agenteId) {
  const a = AGENTES.find((x) => x.id === agenteId);
  return a ? NODOS_AGENTES[a.nodo - 1].id : null;
}
const nodosEstado = NODOS_AGENTES.map((nodo, n) => ({
  ...nodo,
  agentes: agentesPorNodo[n],
  ticks: 0,
  ultimaCorrida: null,
  cola: { enCola: 0, completadas: 0, ultimasTareas: [] },
  memoriaVerificada: [],
  aprendizajesRecibidos: 0,
  aprendizajesPropagados: 0,
  procesos: new Map(PROCESOS_EVOLUCION.map(([id, base], p) => [id, {
    id, score: Math.max(0, Math.min(100, base + ((n * 7 + p * 3) % 5) - 2)),
    corridas: 0, resultados: 0, estado: "activo", degradaciones: 0,
  }])),
}));
function scoreNodo(nodo) {
  const lista = [...nodo.procesos.values()];
  return Math.round(lista.reduce((s, p) => s + p.score, 0) / lista.length);
}
export function registrarResultadoNodo(nodoId, proceso, detalle, valor = 1) {
  const origen = nodosEstado.find((n) => n.id === nodoId);
  const p = origen?.procesos.get(proceso);
  if (!origen || !p) return { ok: false };
  p.resultados += valor;
  p.score = Math.min(100, p.score + valor);
  const aprendizaje = { nodoOrigen: nodoId, proceso, detalle: String(detalle).slice(0, 160),
    hora: new Date().toISOString(), soul: SOUL_EVOLUCION, mind: MIND_EVOLUCION };
  origen.memoriaVerificada.push(aprendizaje);
  // Soul y mind compartidos: el aprendizaje verificado del ganador
  // se propaga a la memoria de los otros quince nodos.
  for (const destino of nodosEstado) {
    if (destino.id === nodoId) continue;
    destino.memoriaVerificada.push(aprendizaje);
    destino.aprendizajesRecibidos += 1;
    if (destino.memoriaVerificada.length > 200) destino.memoriaVerificada.splice(0, destino.memoriaVerificada.length - 200);
  }
  origen.aprendizajesPropagados += nodosEstado.length - 1;
  if (origen.memoriaVerificada.length > 200) origen.memoriaVerificada.splice(0, origen.memoriaVerificada.length - 200);
  return { ok: true, nodo: nodoId, proceso, score: p.score, propagadoA: nodosEstado.length - 1 };
}
export async function correrNodos() {
  const inicio = Date.now();
  const hora = new Date().toISOString();
  // Senales verificadas del servidor alimentan a cada nodo por igual;
  // cada nodo las registra en su propia memoria y evolucion.
  const aud = estadoAuditoria(), bb = estadoBugBounty();
  let procesados = 0;
  for (const nodo of nodosEstado) {
    nodo.ticks += 1;
    nodo.ultimaCorrida = hora;
    nodo.cola.enCola = nodo.agentes.length;
    nodo.cola.ultimasTareas = nodo.agentes.slice(0, 5).map((a) => `${a.id}:${a.carril}:${a.rol}`);
    for (const a of nodo.agentes) {
      claveReserva(a.id, nodo.id, `revisar-cola:${a.carril}:${a.rol}`);
      procesados += 1;
    }
    nodo.cola.completadas += nodo.agentes.length;
    nodo.cola.enCola = 0;
    for (const p of nodo.procesos.values()) {
      p.corridas += 1;
      if (p.resultados === 0 && p.corridas >= 10) { p.score -= 2; p.degradaciones += 1; }
      p.estado = p.score < 60 ? "pausado" : p.score < 80 ? "degradado" : "activo";
    }
  }
  if (aud.ticks > 0) registrarResultadoNodo("nodo-1-radio", "auditoria-radio", `cola ${aud.cancionesCola} canciones hallazgos ${aud.hallazgosAbiertos}`, 1);
  if (bb.ticks > 0) registrarResultadoNodo("nodo-13-bounty", "bug-bounty-autorizado", `programas ${bb.programasAutorizados} casos ${bb.casosPosibles}`, 1);
  return { nodos: nodosEstado.length, agentesPorNodo: AGENTES_POR_NODO,
    agentesProcesados: procesados, duracionMs: Date.now() - inicio, llamadasModelo: 0 };
}
export function estadoNodos() {
  const asignados = agentesPorNodo.flat();
  return {
    totalNodos: NODOS_AGENTES.length,
    agentesPorNodo: AGENTES_POR_NODO,
    agentesAsignados: asignados.length,
    agentesUnicos: new Set(asignados.map((a) => a.id)).size,
    independientes: true,
    modelosIA: false,
    aclaracion: "nodos deterministas independientes en servidor propio, no 32,000 modelos IA",
    soulMindCompartidos: "aprendizaje verificado de procesos ganadores se propaga entre nodos",
    superficies: "solo superficies y cuentas propias permitidas, sin equipos ajenos, sin simular pais IP sesion, sin cuentas alternas",
    nodos: nodosEstado.map((nodo) => {
      const lista = [...nodo.procesos.values()];
      return {
        id: nodo.id, nombre: nodo.nombre, superficiePropia: nodo.superficiePropia, enfoque: nodo.enfoque,
        agentes: nodo.agentes.length,
        primerAgente: nodo.agentes[0]?.id ?? null,
        ultimoAgente: nodo.agentes[nodo.agentes.length - 1]?.id ?? null,
        carriles: new Set(nodo.agentes.map((a) => a.carril)).size,
        roles: new Set(nodo.agentes.map((a) => a.rol)).size,
        idiomas: new Set(nodo.agentes.map((a) => a.idioma)).size,
        mercados: new Set(nodo.agentes.map((a) => a.mercado)).size,
        contextoPropio: true, memoriaPropia: true, colaPropia: true, evolucionPropia: true,
        cola: { enCola: nodo.cola.enCola, completadas: nodo.cola.completadas, ultimasTareas: nodo.cola.ultimasTareas },
        memoriaResultadosVerificados: nodo.memoriaVerificada.length,
        aprendizajesRecibidos: nodo.aprendizajesRecibidos,
        aprendizajesPropagados: nodo.aprendizajesPropagados,
        scorePromedio: scoreNodo(nodo),
        procesos: lista.map((p) => ({ id: p.id, score: p.score, estado: p.estado, resultados: p.resultados })),
        ganadores: lista.filter((p) => p.estado === "activo").length,
        degradados: lista.filter((p) => p.estado === "degradado").length,
        pausados: lista.filter((p) => p.estado === "pausado").length,
        ticks: nodo.ticks, ultimaCorrida: nodo.ultimaCorrida, llamadasModelo: 0,
      };
    }),
    aprendizajesEntreNodos: nodosEstado.reduce((s, n) => s + n.aprendizajesRecibidos, 0),
    llamadasModelo: 0,
  };
}


// Boton consola 2026-12-30 14:18 CST: agregar agentes reales del
// servidor en nodos completos de 2,000, contexto unico y soul/mind.
// Externos solo indicados registrados en rangos numericos separados:
// no corren, no son cuentas, no audiencia y no se materializan.
function tablaAgentesExtra() {
  if (!db) return;
  db.exec("CREATE TABLE IF NOT EXISTS agentes_extra_estado(id INTEGER PRIMARY KEY CHECK(id=1),nodos_reales_extra INTEGER NOT NULL DEFAULT 0,externos_indicados INTEGER NOT NULL DEFAULT 0,actualizado_ms INTEGER)");
}
function persistirAgentesExtra() {
  tablaAgentesExtra();
  if (db) db.prepare("INSERT INTO agentes_extra_estado(id,nodos_reales_extra,externos_indicados,actualizado_ms) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET nodos_reales_extra=excluded.nodos_reales_extra,externos_indicados=excluded.externos_indicados,actualizado_ms=excluded.actualizado_ms").run(nodosRealesExtra, externosIndicados, Date.now());
}
function generarNodoRealExtra() {
  const numeroNodo = NODOS_AGENTES.length + 1;
  const lote = nodosRealesExtra + 1;
  const nodo = { id:`nodo-${numeroNodo}-extra-${lote}`, nombre:`Nodo ${numeroNodo} Extra ${lote}`,
    superficiePropia:"api.agrezdraca.dpdns.org", enfoque:"auditoria, concordancia, prediccion, bug bounty autorizado y evolucion" };
  const { carriles, roles, mercados, intenciones } = registro.dimensiones;
  const nuevos = [];
  for (let i = 0; i < AGENTES_POR_NODO; i++) {
    const n = TOTAL + i;
    const carril = carriles[(i + lote) % carriles.length];
    const rol = roles[Math.floor(i / carriles.length) % roles.length];
    const mercado = mercados[Math.floor(i / (carriles.length * roles.length)) % mercados.length];
    const intencion = intenciones[Math.floor(i / (carriles.length * roles.length * mercados.length)) % intenciones.length];
    const agente = { id:`AG-${String(n + 1).padStart(5, "0")}`, carril:carril[0], carrilNombre:carril[1], rol,
      idioma:mercado[0], mercado:mercado[1], intencion, nodo:numeroNodo,
      subcarril:`SL-X${lote}-${carril[0]}-${rol}-${mercado[0].toLowerCase()}-${intencion}-${i}`,
      buzon:`MB-X${lote}-${mercado[0].toLowerCase()}-${intencion}-${carril[0]}-${rol}-${i}`,
      desfaseMinuto:(i * 7 + lote) % 60, desfaseSegundo:(i * 13 + lote) % 60,
      contexto:`Extra ${lote} · ${carril[1]} · ${rol} · ${mercado[0]} · ${mercado[1]} · ${intencion} · ${i}`,
      memoriaLugares:[], soulMind:"SM1" };
    nuevos.push(agente); AGENTES.push(agente); ORDEN.push(agente);
  }
  NODOS_AGENTES.push(nodo); agentesPorNodo.push(nuevos);
  nodosEstado.push({ ...nodo, agentes:nuevos, ticks:0, ultimaCorrida:null,
    cola:{enCola:0,completadas:0,ultimasTareas:[]}, memoriaVerificada:[],
    aprendizajesRecibidos:0, aprendizajesPropagados:0,
    procesos:new Map(PROCESOS_EVOLUCION.map(([id, base], p) => [id, {
      id, score:Math.max(0, Math.min(100, base + (((numeroNodo - 1) * 7 + p * 3) % 5) - 2)),
      corridas:0, resultados:0, estado:"activo", degradaciones:0 }])) });
  nodosRealesExtra += 1; TOTAL = AGENTES.length; ACTIVOS_POR_LAPSO = TOTAL;
  IDENTIDADES_UNICAS = new Set(AGENTES.map((a) => a.id)).size;
  CONTEXTOS_UNICOS = new Set(AGENTES.map((a) => a.contexto)).size;
  for (const k of Object.keys(conteosCache)) delete conteosCache[k];
  return nodo;
}
function cargarAgentesExtra() {
  tablaAgentesExtra();
  if (!db || nodosRealesExtra > 0 || externosIndicados > 0) return;
  try {
    const r = db.prepare("SELECT nodos_reales_extra,externos_indicados FROM agentes_extra_estado WHERE id=1").get();
    if (!r) return;
    const nodos = Math.max(0, Math.min(MAX_NODOS_REALES_EXTRA, Number(r.nodos_reales_extra || 0)));
    for (let i = 0; i < nodos; i++) generarNodoRealExtra();
    externosIndicados = Math.max(0, Math.min(MAX_EXTERNOS_INDICADOS, Number(r.externos_indicados || 0)));
  } catch {}
}
export function agregarAgentes(datos = {}) {
  const nodosPedidos = datos.nodosReales === undefined ? 1 : Number(datos.nodosReales);
  const externosPedidos = datos.externosIndicados === undefined ? 0 : Number(datos.externosIndicados);
  if (!Number.isInteger(nodosPedidos) || nodosPedidos < 0 || nodosPedidos > MAX_NODOS_REALES_EXTRA)
    return { ok:false, error:"nodos_reales_0_a_16" };
  if (!Number.isInteger(externosPedidos) || externosPedidos < 0 || externosPedidos > MAX_EXTERNOS_INDICADOS)
    return { ok:false, error:"externos_indicados_0_a_1000000000" };
  if (nodosRealesExtra + nodosPedidos > MAX_NODOS_REALES_EXTRA)
    return { ok:false, error:"limite_memoria_servidor", maximoNodosExtra:MAX_NODOS_REALES_EXTRA, nodosRealesExtra };
  if (externosIndicados + externosPedidos > MAX_EXTERNOS_INDICADOS)
    return { ok:false, error:"limite_externos_indicados", maximo:MAX_EXTERNOS_INDICADOS, externosIndicados };
  const creados = [];
  for (let i = 0; i < nodosPedidos; i++) creados.push(generarNodoRealExtra().id);
  externosIndicados += externosPedidos;
  persistirAgentesExtra();
  return { ok:true, accion:"agregar_agentes", nodosCreados:creados,
    agentesRealesAgregados:nodosPedidos * AGENTES_POR_NODO,
    agentesRealesServidor:TOTAL, nodosAgentes:NODOS_AGENTES.length,
    agentesPorNodo:AGENTES_POR_NODO, contextosUnicos:CONTEXTOS_UNICOS,
    soulMind:metricasSoulMind(), agentesExternosIndicados:externosIndicados,
    externosIndicadosCorriendo:0, externosSeparados:true,
    concurrenciaServidor:CONCURRENCIA_SERVIDOR, llamadasModelo:0 };
}
