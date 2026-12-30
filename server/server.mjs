// Servidor API Radio Agrez Draca fuera de cuota Cloudflare.
// Reusa el _worker.js de oleada5cx tal cual; solo adapta env.DB (D1 -> SQLite)
// y env.ASSETS (fetch al origen Pages). Sin cambios de diseño ni de botón.
import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import worker from "./worker.mjs";
import { initProcesos, arrancarProcesos, estadoProcesos, correrTrabajo, TRABAJOS, actualizarCasoBounty } from "./procesos.mjs";
import { estadoPrediccion, predecirBusquedas } from "./prediccion-busquedas.mjs";
import { arrancarBucleCuadro, estadoCuadro } from "./cuadro.mjs";
import { arrancarAgentes, estadoAgentes, agregarAgentes } from "./agentes.mjs";
import { arrancarNodoCriterio, estadoCriterio } from "./criterio-bandlab.mjs";
import { arrancarMaestro, estadoMaestro, correrMaestro } from "./maestro.mjs";
import { arrancarConsola, estadoConsola, ejecutarOrden, actualizarLimites, gestionarParametro, agregarAgentesConsola, paginaConsola } from "./consola.mjs";

const db = new DatabaseSync(process.env.DB_PATH || "./agrez-radio.sqlite");
db.exec("PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;");

function stmt(sql, params = []) {
  return {
    bind: (...p) => stmt(sql, p),
    async first() {
      const row = db.prepare(sql).get(...params);
      return row === undefined ? null : row;
    },
    async all() {
      return { results: db.prepare(sql).all(...params) };
    },
    async run() {
      const r = db.prepare(sql).run(...params);
      return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
    },
  };
}
const DB = {
  prepare: (sql) => stmt(sql),
  async batch(stmts) {
    const out = [];
    db.exec("BEGIN");
    try {
      for (const s of stmts) out.push(await s.run());
      db.exec("COMMIT");
    } catch (e) { db.exec("ROLLBACK"); throw e; }
    return out;
  },
};

const env = {
  DB,
  // Este servidor NO es maestro del contador: lee siempre el maestro unico
  // /api/events de la radio canonica (orden Agrez 2026-12-30 10:11 CST).
  COUNTER_MASTER_URL: process.env.COUNTER_MASTER_URL ||
    "https://radio.agrezdraca.dpdns.org/api/events",
  ASSETS: { fetch: (req) => fetch(req) },
  SESSION_SECRET: process.env.SESSION_SECRET || "",
  ADMIN_PASSWORD_HASH: process.env.ADMIN_PASSWORD_HASH || "",
  SKULL_SALT: process.env.SKULL_SALT || "",
  COMMENT_WEBHOOK_URL: process.env.COMMENT_WEBHOOK_URL || "",
  MERCADOPAGO_ACCESS_TOKEN: process.env.MERCADOPAGO_ACCESS_TOKEN || "",
  MERCADOPAGO_WEBHOOK_SECRET: process.env.MERCADOPAGO_WEBHOOK_SECRET || "",
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || "",
};
const ctx = { waitUntil: (p) => { Promise.resolve(p).catch(() => {}); } };

const ALLOWED = new Set([
  "https://radio.agrezdraca.dpdns.org",
  "https://agrezdraca.dpdns.org",
  "https://www.agrezdraca.dpdns.org",
  "https://covers.agrezdraca.dpdns.org",
  "https://agrezdraca.pages.dev",
  "https://agrezdraca.neocities.org",
  "https://agrezdracaoficial.netlify.app",
]);

const server = http.createServer(async (req, res) => {
  try {
    const origin = req.headers.origin || "";
    const cors = ALLOWED.has(origin)
      ? { "access-control-allow-origin": origin, "access-control-allow-credentials": "true",
          "access-control-allow-methods": "GET, POST, OPTIONS, DELETE",
          "access-control-allow-headers": req.headers["access-control-request-headers"] || "content-type, x-agrez-device",
          "vary": "Origin" }
      : {};
    if (req.method === "OPTIONS") { res.writeHead(204, cors); return res.end(); }

    // Procesos deterministas del servidor (2026-12-24): estado publico de
    // solo lectura y corrida manual protegida por token de entorno.
    const rutaProcesos = (req.url || "").split("?")[0];
    if (req.method === "GET" && (rutaProcesos === "/api/procesos/estado" || rutaProcesos === "/proxy/health")) {
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(estadoProcesos()));
    }
    // Cuadro registrado en el servidor externo (2026-12-27): solo conteos
    // agregados y estados; sin estrategia interna ni datos privados.
    if (req.method === "GET" && rutaProcesos === "/api/cuadro/estado") {
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(estadoCuadro()));
    }
    // 32,000 agentes activos y paralelos en 16 nodos de 2,000 en el servidor (2026-12-30):
    // solo conteos agregados, sin datos privados ni estrategia.
    if (req.method === "GET" && rutaProcesos === "/api/agentes/estado") {
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify({ ...estadoAgentes(), nodoCriterioBandLab: estadoCriterio(), agenteMaestro: estadoMaestro() }));
    }
    // Nodo 17 criterio BandLab cada 10 minutos, determinista, sin modelo ni login.
    if (req.method === "GET" && rutaProcesos === "/api/criterio/bandlab/estado") {
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(estadoCriterio()));
    }
    // Agente maestro de todos los nodos, determinista, sin login ni credenciales.
    if (req.method === "GET" && rutaProcesos === "/api/maestro/estado") {
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(estadoMaestro()));
    }
    if (req.method === "GET" && rutaProcesos === "/consola") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8", ...cors }); return res.end(paginaConsola());
    }
    if (req.method === "GET" && rutaProcesos === "/api/consola/estado") {
      res.writeHead(200, { "content-type": "application/json", ...cors }); return res.end(JSON.stringify(estadoConsola()));
    }
    if (req.method === "POST" && (rutaProcesos === "/api/consola/orden" || rutaProcesos === "/api/consola/limites" || rutaProcesos === "/api/consola/parametros" || rutaProcesos === "/api/consola/agentes")) {
      const chunks=[]; for await (const c of req) chunks.push(c);
      let datos={}; try{datos=JSON.parse(Buffer.concat(chunks).toString()||"{}")}catch{}
      const r=rutaProcesos.endsWith("/orden")?ejecutarOrden(datos.texto||datos.orden||""):rutaProcesos.endsWith("/agentes")?agregarAgentesConsola(datos):rutaProcesos.endsWith("/parametros")?gestionarParametro(datos):actualizarLimites(datos);
      res.writeHead(r.ok?200:400,{"content-type":"application/json",...cors}); return res.end(JSON.stringify(r));
    }
    // Predicción invisible de búsquedas de interés: código de servidor,
    // sin tocar diseño ni estructura visible de la página.
    if (req.method === "GET" && rutaProcesos === "/api/prediccion/busquedas") {
      const u = new URL(req.url, "https://api.agrezdraca.dpdns.org");
      const mercado = u.searchParams.get("mercado") || "";
      const limite = Number(u.searchParams.get("limite") || 50);
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(mercado
        ? { ok: true, mercado, resultados: predecirBusquedas({ mercado, limite }) }
        : estadoPrediccion()));
    }
    if (req.method === "POST" && rutaProcesos === "/api/procesos/correr") {
      const token = process.env.PROCESOS_TOKEN || "";
      if (!token || req.headers["x-procesos-token"] !== token) {
        res.writeHead(403, { "content-type": "application/json", ...cors });
        return res.end(JSON.stringify({ ok: false, error: "procesos_token" }));
      }
      const jobId = new URL(req.url, "https://api.agrezdraca.dpdns.org").searchParams.get("job") || "";
      const job = TRABAJOS.find((j) => j.id === jobId);
      if (!job) { res.writeHead(404, { "content-type": "application/json", ...cors });
        return res.end(JSON.stringify({ ok: false, error: "job_no_existe" })); }
      const r = await correrTrabajo(job, { forzar: true });
      res.writeHead(200, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(r));
    }

    if (req.method === "POST" && rutaProcesos === "/api/procesos/bounty/caso") {
      const token = process.env.PROCESOS_TOKEN || "";
      if (!token || req.headers["x-procesos-token"] !== token) {
        res.writeHead(403, { "content-type": "application/json", ...cors });
        return res.end(JSON.stringify({ ok: false, error: "procesos_token" }));
      }
      const u = new URL(req.url, "https://api.agrezdraca.dpdns.org");
      const r = actualizarCasoBounty(u.searchParams.get("clave") || "", u.searchParams.get("estado") || "");
      res.writeHead(r.ok ? 200 : 404, { "content-type": "application/json", ...cors });
      return res.end(JSON.stringify(r));
    }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const host = req.headers["x-forwarded-host"] || req.headers.host || "api.agrezdraca.dpdns.org";
    const proto = req.headers["x-forwarded-proto"] || "https";
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (v) headers.set(k, Array.isArray(v) ? v.join(", ") : v);
    const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket.remoteAddress || "";
    if (ip) headers.set("cf-connecting-ip", ip);
    const country = req.headers["cf-ipcountry"] || req.headers["x-vercel-ip-country"] || "";
    const request = new Request(`${proto}://${host}${req.url}`, {
      method: req.method, headers,
      body: ["GET", "HEAD"].includes(req.method) || body.length === 0 ? undefined : body,
    });
    if (country) request.cf = { country };
    const response = await worker.fetch(request, env, ctx);
    const outHeaders = {};
    response.headers.forEach((v, k) => { outHeaders[k] = v; });
    Object.assign(outHeaders, cors);
    const setCookie = response.headers.getSetCookie ? response.headers.getSetCookie() : [];
    if (setCookie.length) outHeaders["set-cookie"] = setCookie;
    res.writeHead(response.status, outHeaders);
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (e) {
    console.error(e);
    res.writeHead(503, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "api_error" }));
  }
});
const port = Number(process.env.PORT || 10000);
// Calentamiento: siembra tracks/chat en base nueva para que /api/live viva al primer golpe.
try {
  await worker.fetch(new Request("https://api.agrezdraca.dpdns.org/api/queue"), env, ctx);
  await worker.fetch(new Request("https://api.agrezdraca.dpdns.org/api/chat/messages?limit=1"), env, ctx);
} catch (e) { console.error("warmup", e); }
// Procesos complejos en el servidor, no en el modelo (orden 2026-12-24 08:53).
// La senal maestra se revisa en proceso contra el worker: sin llamada de red
// a si mismo y sin tocar el contador.
try {
  initProcesos({ database: db, fetchInterno: (ruta) =>
    worker.fetch(new Request(`https://api.agrezdraca.dpdns.org${ruta}`,
      { headers: { "user-agent": "AgaresHealthCheck/1.0 (interno)" } }), env, ctx) });
  console.log("procesos", JSON.stringify(arrancarProcesos()));
} catch (e) { console.error("procesos", e); }
// Bucle del cuadro al 100% sin alterar valores editados (2026-12-27).
try {
  console.log("cuadro", JSON.stringify(arrancarBucleCuadro()));
} catch (e) { console.error("cuadro", e); }
// 32,000 agentes activos y paralelos en 16 nodos de 2,000 en el servidor, sin modelo.
try {
  const a = arrancarAgentes({ database: db });
  console.log("agentes", JSON.stringify({
    totalRegistrado: a.totalRegistrado,
    carrilesActivosParalelos: a.carrilesActivosParalelos,
    concurrenciaServidor: a.concurrenciaServidor,
    llamadasModelo: a.llamadasModelo,
  }));
} catch (e) { console.error("agentes", e); }
try {
  console.log("criterio-bandlab", JSON.stringify(arrancarNodoCriterio({ database: db })));
} catch (e) { console.error("criterio-bandlab", e); }
try {
  console.log("maestro", JSON.stringify(arrancarMaestro({ database: db, estadoAgentes, estadoCriterio, estadoProcesos })));
} catch (e) { console.error("maestro", e); }
try{console.log("consola",JSON.stringify(arrancarConsola({database:db,estadoAgentes,estadoCriterio,estadoMaestro,correrMaestro,agregarAgentes})));}catch(e){console.error("consola",e);}
server.listen(port, () => console.log(`agrez-radio-api en :${port}`));
