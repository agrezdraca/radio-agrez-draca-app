#!/usr/bin/env node
// Vigilancia pasiva de alcance publico de bug bounty para el servidor propio.
// Node >=18, sin dependencias. Solo GET ligero a URLs oficiales listadas en
// programas.json. Sin credenciales, sin cookies, sin escaneo, sin pruebas
// activas contra cuentas/APIs, sin enviar reportes ni contactar empresas.
// Salida: JSON lines por stdout SOLO ante primera observacion, cambio
// material o error. Resumen operativo por stderr. Sin puertos, sin bucles:
// una corrida y termina (el runner del servidor decide la cadencia).
//
// Uso:
//   node vigilancia.mjs --dry                 # plan, cero red, cero escritura
//   node vigilancia.mjs --once                # corrida real de vencidos
//   node vigilancia.mjs --once --only xai     # un solo programa
//   node vigilancia.mjs --once --limit 5 --force
//   node vigilancia.mjs --once --estado /ruta/estado.json --programas /ruta/programas.json
import { readFileSync, writeFileSync, renameSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const UA = 'AgaresBugBountyWatch/1.0 (+https://radio.agrezdraca.dpdns.org/; vigilancia pasiva de alcance publico)';
const TIMEOUT_MS = 10_000;
const MAX_BYTES = 524_288; // 512 KiB por respuesta, se corta el resto
const CONCURRENCIA = 2;
const PAUSA_MS = 1_500; // entre inicios de peticion, ritmo respetuoso
const ESTADOS_CONSULTABLES = new Set(['activo', 'reserva']); // pausa/condicionado: nunca se consultan

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const DRY = args.includes('--dry');
const FORCE = args.includes('--force');
const ONLY = opt('--only', null);
const LIMIT = Math.max(0, parseInt(opt('--limit', '0'), 10) || 0);
const PATH_PROGRAMAS = opt('--programas', join(DIR, 'programas.json'));
const PATH_ESTADO = opt('--estado', join(DIR, 'estado-vigilancia.json'));

export function normalizar(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ').replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&quot;/gi, '"')
    // Tokens volatiles (nonces/hashes largos) fuera para no disparar falsos cambios.
    .replace(/\b[A-Za-z0-9+/=_-]{40,}\b/g, ' ')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}

export function hashTexto(texto) {
  return createHash('sha256').update(texto, 'utf8').digest('hex');
}

// Senales materiales: si cambia su presencia, el cambio importa aunque el
// resto del texto sea ruido de plantilla.
const SENALES = {
  recompensa: /\b(reward|bounty|payout|recompensa)\b/,
  alcance: /\b(scope|in scope|out of scope|alcance)\b/,
  canal_reporte: /\b(submit|report|disclosure|hackerone|bugcrowd|yeswehack)\b/,
  pausa: /\b(paused|closed|no longer accepting|pausado|cerrado)\b/,
  security_txt: /security\.txt|contact:|expires:/,
};
export function senales(texto) {
  return Object.fromEntries(Object.entries(SENALES).map(([k, re]) => [k, re.test(texto)]));
}

function cargarJson(path, def) {
  if (!existsSync(path)) return def;
  return JSON.parse(readFileSync(path, 'utf8'));
}
function guardarEstado(estado) {
  const tmp = PATH_ESTADO + '.tmp';
  writeFileSync(tmp, JSON.stringify(estado, null, 1) + '\n');
  renameSync(tmp, PATH_ESTADO); // escritura atomica, no rompe estado previo
}
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const emitir = (ev) => process.stdout.write(JSON.stringify({ ts: new Date().toISOString(), ...ev }) + '\n');

async function leerLimitado(res) {
  const lector = res.body?.getReader();
  if (!lector) return '';
  const trozos = []; let total = 0;
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    total += value.length;
    if (total > MAX_BYTES) { trozos.push(value.subarray(0, value.length - (total - MAX_BYTES))); await lector.cancel().catch(() => {}); break; }
    trozos.push(value);
  }
  return Buffer.concat(trozos).toString('utf8');
}

async function revisar(prog, permitidas) {
  // Allowlist dura: solo la URL exacta listada para este programa, solo https.
  const url = prog.url_alcance;
  if (!permitidas.has(url) || !url.startsWith('https://'))
    return { error: 'url_no_permitida' };
  try {
    const res = await fetch(url, {
      method: 'GET', redirect: 'follow',
      headers: { 'user-agent': UA, accept: 'text/html,text/plain;q=0.9' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const cuerpo = await leerLimitado(res);
    if (res.status === 429 || res.status === 403)
      return { status: res.status, error: 'limitado_por_proveedor', final: res.url };
    if (res.status < 200 || res.status >= 400)
      return { status: res.status, error: 'http_' + res.status, final: res.url };
    const texto = normalizar(cuerpo);
    return { status: res.status, final: res.url, hash: hashTexto(texto), senales: senales(texto), caracteres: texto.length };
  } catch (e) {
    return { status: 0, error: String(e.cause?.code || e.name || 'error_red') };
  }
}

async function main() {
  const doc = cargarJson(PATH_PROGRAMAS, null);
  if (!doc?.programas?.length) { console.error('programas.json invalido o vacio'); process.exitCode = 2; return; }
  const programas = doc.programas;
  const permitidas = new Set(programas.map((p) => p.url_alcance));
  const estado = cargarJson(PATH_ESTADO, { programas: {}, reservas: {}, corridas: 0 });
  estado.programas ??= {}; estado.reservas ??= {};
  const ahora = Date.now();

  let cola = programas.filter((p) => ESTADOS_CONSULTABLES.has(p.estado));
  if (ONLY) cola = cola.filter((p) => p.id === ONLY);
  const vencidos = [], saltados = [];
  for (const p of cola) {
    const prev = estado.programas[p.id];
    const ventana = Math.floor(ahora / (p.cadencia_horas * 3600_000));
    const claveReserva = `${p.id}|hash_contenido_normalizado|${ventana}`;
    if (prev?.pausa_hasta && ahora < prev.pausa_hasta && !FORCE) { saltados.push([p.id, 'pausa_por_limite_proveedor']); continue; }
    if (!FORCE && prev?.ultima_revision && ahora - prev.ultima_revision < p.cadencia_horas * 3600_000) { saltados.push([p.id, 'cadencia_no_vencida']); continue; }
    if (!FORCE && estado.reservas[claveReserva]) { saltados.push([p.id, 'reserva_unica_ya_tomada']); continue; }
    vencidos.push({ p, claveReserva });
  }
  const seleccion = LIMIT ? vencidos.slice(0, LIMIT) : vencidos;

  if (DRY) {
    emitir({ tipo: 'plan_seco', consultaria: seleccion.map(({ p }) => p.id),
      saltados: saltados.map(([id, motivo]) => ({ id, motivo })),
      no_consultables: programas.filter((p) => !ESTADOS_CONSULTABLES.has(p.estado)).map((p) => ({ id: p.id, estado: p.estado })),
      red: 'ninguna', escritura: 'ninguna' });
    console.error(`dry: ${seleccion.length} consultaria, ${saltados.length} saltados, 0 peticiones`);
    return;
  }

  let eventos = 0, errores = 0, ultimoInicio = 0;
  const hostsLimitados = new Set();
  let indice = 0;
  async function trabajador() {
    while (indice < seleccion.length) {
      const { p, claveReserva } = seleccion[indice++];
      const host = new URL(p.url_alcance).host;
      if (hostsLimitados.has(host)) continue;
      const espera = ultimoInicio + PAUSA_MS - Date.now();
      if (espera > 0) await dormir(espera);
      ultimoInicio = Date.now();
      estado.reservas[claveReserva] = ahora; // reserva unica programa+chequeo+ventana
      const r = await revisar(p, permitidas);
      const prev = estado.programas[p.id];
      if (r.error) {
        errores++; eventos++;
        if (r.error === 'limitado_por_proveedor') {
          hostsLimitados.add(host);
          estado.programas[p.id] = { ...prev, pausa_hasta: ahora + 24 * 3600_000, ultimo_error: r.error, ultima_revision: ahora };
        } else {
          estado.programas[p.id] = { ...prev, ultimo_error: r.error, ultima_revision: ahora };
        }
        emitir({ tipo: 'error', programa: p.id, flanco: p.flanco, url: p.url_alcance, status: r.status ?? 0, error: r.error, despertar_modelo: false });
        continue;
      }
      const cambioHash = prev?.hash && prev.hash !== r.hash;
      const cambioSenales = prev?.senales && JSON.stringify(prev.senales) !== JSON.stringify(r.senales);
      const cambioFinal = prev?.url_final && prev.url_final !== r.final;
      estado.programas[p.id] = { hash: r.hash, senales: r.senales, url_final: r.final, status: r.status, ultima_revision: ahora };
      if (!prev?.hash) {
        eventos++;
        emitir({ tipo: 'primera_observacion', programa: p.id, flanco: p.flanco, url: p.url_alcance, status: r.status, hash: r.hash, senales: r.senales, despertar_modelo: false });
      } else if (cambioHash || cambioSenales || cambioFinal) {
        eventos++;
        // Candidato a revision del modelo: puede ser reglas/recompensa/canal
        // o ruido de plantilla. El servidor nunca concluye ni reporta solo.
        emitir({ tipo: 'cambio_material_candidato', programa: p.id, flanco: p.flanco, url: p.url_alcance,
          hash_anterior: prev.hash, hash_nuevo: r.hash,
          senales_anteriores: prev.senales, senales_nuevas: r.senales,
          url_final_anterior: prev.url_final, url_final_nueva: r.final,
          despertar_modelo: true });
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCIA, seleccion.length || 1) }, trabajador));
  // Poda de reservas viejas (> 8 dias) para que el estado no crezca sin fin.
  for (const k of Object.keys(estado.reservas)) if (ahora - estado.reservas[k] > 8 * 86400_000) delete estado.reservas[k];
  estado.corridas = (estado.corridas || 0) + 1;
  estado.ultima_corrida = new Date(ahora).toISOString();
  guardarEstado(estado);
  console.error(`corrida: ${seleccion.length} revisados, ${saltados.length} saltados, ${eventos} eventos, ${errores} errores`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  main().catch((e) => { console.error('fatal:', e.message); process.exitCode = 1; });
}
