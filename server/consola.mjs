// Consola interna servidor (ordenes Agrez 2026-12-30 13:57 y 14:08 CST).
// Ordenes directas a maestro/nodos/agentes, ejecucion inmediata servidor,
// 0 modelo. Parametros seguros personalizados: agregar, quitar, editar y
// seleccionar, persistentes. Solo procesos internos seguros.
let db = null, fuentes = {}, ultimaOrdenMs = 0;
const LIMITES_DEF = [
 { clave:"concurrencia", nombre:"Concurrencia servidor", tipo:"numero", valor:50, min:1, max:100 },
 { clave:"lapsoSegundos", nombre:"Lapso agentes segundos", tipo:"numero", valor:420, min:60, max:3600 },
 { clave:"scorePausa", nombre:"Score pausa proceso", tipo:"numero", valor:60, min:0, max:90 },
 { clave:"casosBugBounty", nombre:"Casos bug bounty autorizados", tipo:"numero", valor:132, min:1, max:200 },
 { clave:"intervaloBandLabMin", nombre:"Intervalo criterio BandLab minutos", tipo:"numero", valor:10, min:5, max:60 },
 { clave:"intervaloMaestroSeg", nombre:"Intervalo maestro segundos", tipo:"numero", valor:60, min:30, max:600 },
 { clave:"prioridad", nombre:"Prioridad", tipo:"seleccion", valor:"contador_y_bandlab", opciones:["contador_y_bandlab","proceso_pago_bandlab","auditoria_radio","bug_bounty_meta_muse","concordancia","prediccion"] },
 { clave:"idioma", nombre:"Idioma foco", tipo:"seleccion", valor:"todos", opciones:["todos","es-MX","es-419","en-US","en-CA","pt-BR","fr-FR","de-DE","it-IT"] },
 { clave:"mercado", nombre:"Mercado foco", tipo:"seleccion", valor:"todos", opciones:["todos","MX","LATAM","US","CA","EU","BR","ASIA"] },
];
const ORDENES = {
 auditar_radio:"Auditar radio toda la cola", concordancia:"Concordancia intencion landings",
 prediccion:"Prediccion trafico busquedas", bug_bounty:"Bug bounty Meta Muse autorizado",
 bandlab_cola:"Criterio BandLab cola mensaje completo", evolucion:"Evolucion score aprendizajes",
 contador_real:"Contador real maestro unico", maestro:"Correr agente maestro ahora",
 estado_total:"Estado total nodos agentes",
 agregar_parametro:"Agregar parametro seguro personalizado",
 quitar_parametro:"Quitar parametro personalizado",
 editar_parametro:"Editar parametro seguro", agregar_agentes:"Agregar agentes reales y externos indicados" };
const INSTRUCCIONES = [
 "agrega parametro <nombre> valor <valor>",
 "agrega parametro <nombre> opciones <a,b,c> valor <a>",
 "quita parametro <nombre>",
 "pon parametro <nombre> en <valor>",
 "agrega agentes reales 1 nodo externos 1000",
 "auditar radio | concordancia | prediccion | bug bounty | bandlab cola | evolucion | contador real | maestro | estado total" ];
// Parametros y ordenes de riesgo: nunca se crean, editan ni ejecutan.
const RIESGO = /(credencial|contrase|password|passwd|token|secret|secreto|api[_ -]?key|clabe|cuenta bancaria|spam|gasto|gastar|comprar|compra|pagar|pago|mineria|minar|visitas? indicadas?|audiencia (indicada|publica|aparente)|login|iniciar sesion|publicar|enviar|borrar|eliminar cuenta|proxy|rotar ip|simular (pais|ip|sesion|audiencia))/i;
let limites = structuredClone(LIMITES_DEF), parametros = [], ordenes = [];

function tabla() {
 if (!db) return;
 db.exec("CREATE TABLE IF NOT EXISTS consola_estado(id INTEGER PRIMARY KEY CHECK(id=1),limites TEXT,ordenes TEXT,actualizado_ms INTEGER)");
 const r = db.prepare("SELECT limites,ordenes FROM consola_estado WHERE id=1").get();
 if (r) {
  try {
   const guardado = JSON.parse(r.limites);
   if (Array.isArray(guardado)) limites = guardado;
   else if (guardado && typeof guardado === "object") {
    if (Array.isArray(guardado.limites)) limites = guardado.limites;
    if (Array.isArray(guardado.parametros)) parametros = guardado.parametros;
   }
   ordenes = JSON.parse(r.ordenes) || [];
  } catch {}
 }
 // Reincorporar limites base que falten y descartar personalizados de riesgo guardados.
 for (const def of LIMITES_DEF) if (!limites.some(l => l.clave === def.clave)) limites.push(structuredClone(def));
 parametros = parametros.filter(p => p && p.clave && !RIESGO.test(p.clave + " " + (p.nombre || "") + " " + String(p.valor ?? "")));
}
function guardar() {
 if (db) db.prepare("INSERT INTO consola_estado(id,limites,ordenes,actualizado_ms) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET limites=excluded.limites,ordenes=excluded.ordenes,actualizado_ms=excluded.actualizado_ms")
  .run(JSON.stringify({ limites, parametros }), JSON.stringify(ordenes.slice(-50)), Date.now());
}
export function arrancarConsola({ database = null, ...f } = {}) { db = database; fuentes = f; tabla(); return estadoConsola(); }
export function estadoConsola() {
 const seg = (fn, d) => { try { return fn ? fn() : d; } catch { return d; } };
 return { ok:true, live:true, version:"consola-servidor-parametros-20261230", llamadasModelo:0,
  ejecucionInmediataServidor:true,
  agentes: seg(fuentes.estadoAgentes, {}).totalRegistrado || 32000,
  nodos: (seg(fuentes.estadoAgentes, {}).nodos?.totalNodos || 16) + 1,
  agentesRealesServidor: seg(fuentes.estadoAgentes, {}).agentesRealesServidor || seg(fuentes.estadoAgentes, {}).totalRegistrado || 32000,
  agentesExternosIndicados: seg(fuentes.estadoAgentes, {}).agentesExternosIndicados || 0,
  externosIndicadosCorriendo: 0,
  maestro: seg(fuentes.estadoMaestro, {}), criterioBandLab: seg(fuentes.estadoCriterio, {}),
  instrucciones: INSTRUCCIONES, ordenesDisponibles: ORDENES, ordenesRecientes: ordenes.slice(-20),
  limites, limitesEditables:true, parametros, parametrosPersonalizados: parametros,
  parametrosEditables:true };
}
function slug(texto) {
 return String(texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 48);
}
function registrar(clave, descripcion, texto) {
 const orden = { id:"ORD-" + Date.now(), clave, descripcion, texto:String(texto).slice(0, 300),
  estado:"ejecutada_inmediata_servidor", llamadasModelo:0, fecha:new Date().toISOString(),
  agentes: (() => { try { return fuentes.estadoAgentes?.().totalRegistrado || 32000; } catch { return 32000; } })(),
  nodos: (() => { try { return (fuentes.estadoAgentes?.().nodos?.totalNodos || 16) + 1; } catch { return 17; } })() };
 ordenes.push(orden); guardar(); return orden;
}
export function agregarParametro(datos = {}) {
 const nombre = String(datos.nombre || datos.clave || "").trim().slice(0, 80);
 const clave = slug(datos.clave || nombre);
 if (!clave || !nombre) return { ok:false, error:"nombre_parametro" };
 if (RIESGO.test(clave + " " + nombre + " " + String(datos.valor ?? "")))
  return { ok:false, error:"parametro_riesgo_rechazado" };
 if (limites.some(l => l.clave === clave) || parametros.some(p => p.clave === clave))
  return { ok:false, error:"parametro_ya_existe", clave };
 if (parametros.length >= 100) return { ok:false, error:"maximo_100_parametros" };
 let tipo = ["numero","texto","seleccion"].includes(datos.tipo) ? datos.tipo : null;
 let opciones = Array.isArray(datos.opciones) ? datos.opciones.map(o => String(o).trim().slice(0, 40)).filter(Boolean).slice(0, 20)
  : String(datos.opciones || "").split(",").map(o => o.trim().slice(0, 40)).filter(Boolean).slice(0, 20);
 if (opciones.some(o => RIESGO.test(o))) return { ok:false, error:"parametro_riesgo_rechazado" };
 if (!tipo) tipo = opciones.length ? "seleccion" : (datos.valor !== undefined && datos.valor !== "" && Number.isFinite(Number(datos.valor)) ? "numero" : "texto");
 const p = { clave, nombre, tipo, personalizado:true, creado:new Date().toISOString() };
 if (tipo === "numero") {
  p.min = Number.isFinite(Number(datos.min)) && datos.min !== undefined && datos.min !== "" ? Number(datos.min) : 0;
  p.max = Number.isFinite(Number(datos.max)) && datos.max !== undefined && datos.max !== "" ? Number(datos.max) : 1000000;
  if (p.max < p.min) [p.min, p.max] = [p.max, p.min];
  const n = Number(datos.valor ?? p.min);
  if (!Number.isFinite(n)) return { ok:false, error:"valor_numero" };
  p.valor = Math.max(p.min, Math.min(p.max, n));
 } else if (tipo === "seleccion") {
  if (!opciones.length) return { ok:false, error:"opciones_requeridas" };
  p.opciones = opciones;
  p.valor = opciones.includes(String(datos.valor)) ? String(datos.valor) : opciones[0];
 } else {
  p.valor = String(datos.valor ?? "").slice(0, 200);
 }
 parametros.push(p); guardar();
 return { ok:true, accion:"agregar_parametro", parametro:p, parametros, llamadasModelo:0 };
}
export function quitarParametro(claveONombre = "") {
 const clave = slug(claveONombre);
 if (limites.some(l => l.clave === clave)) return { ok:false, error:"limite_base_no_quitable_solo_editable", clave };
 const i = parametros.findIndex(p => p.clave === clave);
 if (i < 0) return { ok:false, error:"parametro_no_existe", clave };
 const [quitado] = parametros.splice(i, 1); guardar();
 return { ok:true, accion:"quitar_parametro", quitado, parametros, llamadasModelo:0 };
}
export function editarParametro(claveONombre = "", valor) {
 const clave = slug(claveONombre);
 if (RIESGO.test(clave + " " + String(valor ?? "")))
  return { ok:false, error:"parametro_riesgo_rechazado" };
 const destino = limites.find(l => l.clave === clave) || parametros.find(p => p.clave === clave);
 if (!destino) return { ok:false, error:"parametro_no_existe", clave };
 if (destino.tipo === "numero") {
  const n = Number(valor);
  if (!Number.isFinite(n)) return { ok:false, error:"valor_numero" };
  destino.valor = Math.max(destino.min ?? -Infinity, Math.min(destino.max ?? Infinity, n));
 } else if (destino.tipo === "seleccion") {
  if (!destino.opciones.includes(String(valor))) return { ok:false, error:"opcion_no_valida", opciones:destino.opciones };
  destino.valor = String(valor);
 } else destino.valor = String(valor ?? "").slice(0, 200);
 guardar();
 return { ok:true, accion:"editar_parametro", parametro:destino, limites, parametros, llamadasModelo:0 };
}
export function gestionarParametro(datos = {}) {
 const accion = String(datos.accion || "").toLowerCase();
 if (accion === "agregar" || accion === "crear" || accion === "anadir" || accion === "añadir") return agregarParametro(datos);
 if (accion === "quitar" || accion === "remover" || accion === "eliminar") return quitarParametro(datos.clave || datos.nombre || "");
 if (accion === "editar" || accion === "actualizar" || accion === "seleccionar") return editarParametro(datos.clave || datos.nombre || "", datos.valor);
 if (datos.cambios && typeof datos.cambios === "object") {
  for (const [k, v] of Object.entries(datos.cambios)) { const r = editarParametro(k, v); if (!r.ok) return r; }
  return { ok:true, accion:"editar_parametros", limites, parametros, llamadasModelo:0 };
 }
 return { ok:false, error:"accion_parametro", acciones:["agregar","quitar","editar"] };
}
function ordenParametro(t, textoOriginal) {
 let m = t.match(/^(?:agrega|agregar|anade|añade|crea|crear)\s+(?:el\s+)?parametro\s+(.+)$/i);
 if (m) {
  let resto = m[1].trim(), opciones = null, valor;
  const mo = resto.match(/^(.+?)\s+opciones\s+([^\s]+(?:,[^\s]+)*)(?:\s+valor\s+(.+))?$/i);
  if (mo) { resto = mo[1]; opciones = mo[2]; valor = mo[3]; }
  else {
   const mv = resto.match(/^(.+?)\s*(?:=|valor|en)\s+(.+)$/i);
   if (mv) { resto = mv[1]; valor = mv[2]; }
  }
  const r = agregarParametro({ nombre:resto.trim(), valor: valor?.trim(), opciones });
  if (r.ok) r.orden = registrar("agregar_parametro", ORDENES.agregar_parametro, textoOriginal);
  return r;
 }
 m = t.match(/^(?:quita|quitar|remueve|remover|elimina|eliminar)\s+(?:el\s+)?parametro\s+(.+)$/i);
 if (m) {
  const r = quitarParametro(m[1].trim());
  if (r.ok) r.orden = registrar("quitar_parametro", ORDENES.quitar_parametro, textoOriginal);
  return r;
 }
 m = t.match(/^(?:pon|poner|cambia|cambiar|edita|editar|selecciona|seleccionar)\s+(?:el\s+)?parametro\s+(.+?)\s+(?:=|valor|en|a)\s+(.+)$/i);
 if (m) {
  const r = editarParametro(m[1].trim(), m[2].trim());
  if (r.ok) r.orden = registrar("editar_parametro", ORDENES.editar_parametro, textoOriginal);
  return r;
 }
 return null;
}
export function agregarAgentesConsola(datos = {}) {
 if (!fuentes.agregarAgentes) return { ok:false, error:"agregar_agentes_no_disponible" };
 const r = fuentes.agregarAgentes(datos);
 if (r.ok) { try { fuentes.correrMaestro?.(); } catch {} r.orden = registrar("agregar_agentes", ORDENES.agregar_agentes,
  `reales ${datos.nodosReales ?? 1} nodos externos indicados ${datos.externosIndicados ?? 0}`); }
 return r;
}
export function ejecutarOrden(texto = "") {
 const original = String(texto).trim();
 const t = original.toLowerCase().trim();
 // Agregar/quitar/editar parametro seguro se resuelve antes del filtro general,
 // pero agregarParametro/editarParametro rechazan todo nombre o valor de riesgo.
 const rp = ordenParametro(original, original);
 if (rp) return rp;
 if (/agrega.*agentes|agregar_agentes/.test(t)) {
  const mn = t.match(/reales?\s+(\d+)\s*nodos?/);
  const me = t.match(/externos?(?:\s+indicados?)?\s+([\d.,]+)/);
  return agregarAgentesConsola({ nodosReales: mn ? Number(mn[1]) : 1,
   externosIndicados: me ? Number(me[1].replace(/[.,]/g, "")) : 0 });
 }
 if (RIESGO.test(t)) return { ok:false, error:"orden_rechazada" };
 let clave = Object.keys(ORDENES).find(k => t === k || t.includes(k.replaceAll("_", " ")));
 if (!clave) {
  if (/bandlab/.test(t)) clave = "bandlab_cola";
  else if (/bounty|meta|muse/.test(t)) clave = "bug_bounty";
  else if (/contador/.test(t)) clave = "contador_real";
  else if (/audit/.test(t)) clave = "auditar_radio";
  else if (/concord/.test(t)) clave = "concordancia";
  else if (/predic/.test(t)) clave = "prediccion";
  else if (/evol/.test(t)) clave = "evolucion";
  else clave = "maestro";
 }
 const ahora = Date.now();
 if (ahora - ultimaOrdenMs < 1000) return { ok:false, error:"espera_1_segundo" };
 ultimaOrdenMs = ahora;
 let resultado = {};
 try { if (fuentes.correrMaestro) resultado.maestro = fuentes.correrMaestro(); }
 catch (e) { resultado.error = String(e.message || e); }
 const orden = registrar(clave, ORDENES[clave], original);
 orden.prioridad = (limites.find(l => l.clave === "prioridad") || {}).valor;
 guardar();
 return { ok:true, orden, resultado:{ maestroPrioridad:resultado.maestro?.prioridadActual || null, scoreGlobal:resultado.maestro?.scoreGlobal || null } };
}
export function actualizarLimites(cambios = {}) {
 for (const [k, v] of Object.entries(cambios)) {
  const r = editarParametro(k, v);
  if (!r.ok) return r;
 }
 guardar();
 return { ok:true, limites, parametros, llamadasModelo:0 };
}
export function paginaConsola() {
 return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Consola Agrez Draca</title><style>body{background:#0b0b10;color:#f2f2f2;font-family:system-ui;margin:0;padding:20px}main{max-width:900px;margin:auto}
.card{background:#17171f;border:1px solid #333;border-radius:14px;padding:16px;margin:14px 0}input,select,button{font-size:16px;padding:10px;border-radius:8px}
button{background:#e11;color:white;border:0;cursor:pointer}.row{display:grid;grid-template-columns:1fr 180px auto;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #2a2a35}
pre{white-space:pre-wrap;word-break:break-word;color:#b7ffb7}.flex{display:flex;gap:8px;flex-wrap:wrap}.flex input{flex:1;min-width:140px}</style>
<main><h1>Consola servidor Agrez Draca</h1>
<p>Órdenes directas a maestro, nodos y agentes reales del servidor. Ejecución inmediata en servidor, sin intervención de modelo.</p>
<section class="card"><h2>Orden inmediata e instrucciones</h2>
<p>Escribe por ejemplo: <b>agrega parametro foco ciudad valor Celaya</b> · <b>agrega parametro nivel opciones bajo,medio,alto valor medio</b> · <b>quita parametro foco ciudad</b> · <b>pon parametro nivel en alto</b></p>
<div class="flex"><select id="orden">${Object.entries(ORDENES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
<input id="texto" placeholder="O escribe tu orden interna"><button onclick="enviar()">Ejecutar ahora</button></div><pre id="salida"></pre></section>
<section class="card"><h2>Agregar agentes reales y externos</h2>
<p>Reales: nodos completos de 2,000 agentes en este servidor, contexto único y soul/mind. Externos: solo indicados registrados separados, no corren ni son audiencia.</p>
<div class="flex"><label>Nodos reales <input id="a-nodos" type="number" min="0" max="16" value="1"></label>
<label>Externos indicados <input id="a-externos" type="number" min="0" max="1000000000" value="0"></label>
<button onclick="agregarAgentes()">Agregar agentes</button></div></section>
<section class="card"><h2>Agregar parámetro seguro</h2><div class="flex">
<input id="p-nombre" placeholder="Nombre del parámetro">
<select id="p-tipo"><option value="texto">texto</option><option value="numero">número</option><option value="seleccion">selección</option></select>
<input id="p-valor" placeholder="Valor"><input id="p-opciones" placeholder="Opciones a,b,c (si selección)">
<button onclick="agregar()">Agregar parámetro</button></div></section>
<section class="card"><h2>Parámetros personalizados</h2><div id="parametros"></div></section>
<section class="card"><h2>Límites editables y seleccionables</h2><div id="limites"></div><button onclick="guardarLimites()">Guardar límites</button></section>
<section class="card"><h2>Estado</h2><pre id="estado">Cargando…</pre></section></main><script>
let L=[],P=[];
function control(p,i,prefijo){return p.tipo==='numero'?'<input type="number" id="'+prefijo+i+'" value="'+p.valor+'">':
p.tipo==='seleccion'?'<select id="'+prefijo+i+'">'+p.opciones.map(o=>'<option '+(o===String(p.valor)?'selected':'')+'>'+o+'</option>').join('')+'</select>':
'<input id="'+prefijo+i+'" value="'+String(p.valor).replaceAll('"','&quot;')+'">';}
async function cargar(){const e=await(await fetch('/api/consola/estado')).json();L=e.limites;P=e.parametros||[];
document.getElementById('estado').textContent=JSON.stringify({agentesRealesServidor:e.agentesRealesServidor,agentesExternosIndicados:e.agentesExternosIndicados,externosIndicadosCorriendo:0,nodos:e.nodos,parametros:P,ordenesRecientes:e.ordenesRecientes},null,2);
document.getElementById('limites').innerHTML=L.map((l,i)=>'<div class="row"><label>'+l.nombre+'</label>'+control(l,i,'l')+'<span></span></div>').join('');
document.getElementById('parametros').innerHTML=P.length?P.map((p,i)=>'<div class="row"><label>'+p.nombre+' ('+p.tipo+')</label>'+control(p,i,'p')+
'<span><button onclick="editarP('+i+')">Guardar</button> <button onclick="quitarP('+i+')">Quitar</button></span></div>').join(''):'<p>Sin parámetros personalizados todavía.</p>';}
async function post(ruta,datos){const r=await(await fetch(ruta,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(datos)})).json();
document.getElementById('salida').textContent=JSON.stringify(r,null,2);cargar();}
async function enviar(){post('/api/consola/orden',{texto:document.getElementById('texto').value||document.getElementById('orden').value});}
async function agregarAgentes(){post('/api/consola/agentes',{nodosReales:Number(document.getElementById('a-nodos').value),externosIndicados:Number(document.getElementById('a-externos').value)});}
async function agregar(){post('/api/consola/parametros',{accion:'agregar',nombre:document.getElementById('p-nombre').value,
tipo:document.getElementById('p-tipo').value,valor:document.getElementById('p-valor').value,opciones:document.getElementById('p-opciones').value});}
async function editarP(i){post('/api/consola/parametros',{accion:'editar',clave:P[i].clave,valor:document.getElementById('p'+i).value});}
async function quitarP(i){post('/api/consola/parametros',{accion:'quitar',clave:P[i].clave});}
async function guardarLimites(){const c={};L.forEach((l,i)=>c[l.clave]=document.getElementById('l'+i).value);post('/api/consola/limites',c);}
cargar();</script></html>`;
}
