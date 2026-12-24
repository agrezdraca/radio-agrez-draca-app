// Servidor API Radio Agrez Draca fuera de cuota Cloudflare.
// Reusa el _worker.js de oleada5cx tal cual; solo adapta env.DB (D1 -> SQLite)
// y env.ASSETS (fetch al origen Pages). Sin cambios de diseño ni de botón.
import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import worker from "./worker.mjs";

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
server.listen(port, () => console.log(`agrez-radio-api en :${port}`));
