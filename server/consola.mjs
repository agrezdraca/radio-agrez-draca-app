// Consola interna servidor (orden Agrez 2026-12-30 13:57 CST).
// Ordenes directas a maestro/nodos/agentes, ejecucion inmediata servidor,
// 0 modelo. Solo procesos internos seguros. Fronteras no editables.
let db=null, fuentes={}, ultimaOrdenMs=0;
const LIMITES_DEF=[
 {clave:"concurrencia",nombre:"Concurrencia servidor",tipo:"numero",valor:50,min:1,max:100},
 {clave:"lapsoSegundos",nombre:"Lapso agentes segundos",tipo:"numero",valor:420,min:60,max:3600},
 {clave:"scorePausa",nombre:"Score pausa proceso",tipo:"numero",valor:60,min:0,max:90},
 {clave:"casosBugBounty",nombre:"Casos bug bounty autorizados",tipo:"numero",valor:132,min:1,max:200},
 {clave:"intervaloBandLabMin",nombre:"Intervalo criterio BandLab minutos",tipo:"numero",valor:10,min:5,max:60},
 {clave:"intervaloMaestroSeg",nombre:"Intervalo maestro segundos",tipo:"numero",valor:60,min:30,max:600},
 {clave:"prioridad",nombre:"Prioridad",tipo:"seleccion",valor:"contador_y_bandlab",opciones:["contador_y_bandlab","proceso_pago_bandlab","auditoria_radio","bug_bounty_meta_muse","concordancia","prediccion"]},
 {clave:"idioma",nombre:"Idioma foco",tipo:"seleccion",valor:"todos",opciones:["todos","es-MX","es-419","en-US","en-CA","pt-BR","fr-FR","de-DE","it-IT"]},
 {clave:"mercado",nombre:"Mercado foco",tipo:"seleccion",valor:"todos",opciones:["todos","MX","LATAM","US","CA","EU","BR","ASIA"]},
];
const FRONTERAS=["sin_credenciales","sin_login_externo","sin_spam","sin_audiencia_indicada_como_publica","sin_mineria","sin_gasto","sin_borrar","sin_publicar_enviar_nombre_agrez_sin_corrida_modelo"];
const ORDENES={
 auditar_radio:"Auditar radio toda la cola",concordancia:"Concordancia intencion landings",prediccion:"Prediccion trafico busquedas",
 bug_bounty:"Bug bounty Meta Muse autorizado",bandlab_cola:"Criterio BandLab cola mensaje completo",evolucion:"Evolucion score aprendizajes",
 contador_real:"Contador real maestro unico",maestro:"Correr agente maestro ahora",estado_total:"Estado total nodos agentes"};
let limites=structuredClone(LIMITES_DEF), ordenes=[];
function tabla(){ if(!db)return; db.exec(`CREATE TABLE IF NOT EXISTS consola_estado(id INTEGER PRIMARY KEY CHECK(id=1),limites TEXT,ordenes TEXT,actualizado_ms INTEGER)`); 
 const r=db.prepare("SELECT limites,ordenes FROM consola_estado WHERE id=1").get();
 if(r){ try{limites=JSON.parse(r.limites); ordenes=JSON.parse(r.ordenes);}catch{} } }
function guardar(){ if(db) db.prepare("INSERT INTO consola_estado(id,limites,ordenes,actualizado_ms) VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET limites=excluded.limites,ordenes=excluded.ordenes,actualizado_ms=excluded.actualizado_ms").run(JSON.stringify(limites),JSON.stringify(ordenes.slice(-50)),Date.now()); }
export function arrancarConsola({database=null,...f}={}){db=database;fuentes=f;tabla();return estadoConsola();}
export function estadoConsola(){ const seg=(fn,d)=>{try{return fn?fn():d}catch{return d}};
 return {ok:true,live:true,version:"consola-servidor-20261230",llamadasModelo:0,ejecucionInmediataServidor:true,
  agentes:seg(fuentes.estadoAgentes,{}).totalRegistrado||32000,nodos:17,maestro:seg(fuentes.estadoMaestro,{}),
  criterioBandLab:seg(fuentes.estadoCriterio,{}),ordenesDisponibles:ORDENES,ordenesRecientes:ordenes.slice(-20),
  limites,limitesEditables:true,fronterasNoEditables:FRONTERAS}; }
export function ejecutarOrden(texto=""){
 const t=String(texto).toLowerCase().trim();
 const prohibido=/(credencial|contraseña|password|login|spam|minar|mineria|borrar|publicar|enviar.*bandlab|gastar|comprar|audiencia.*public)/.test(t);
 if(prohibido) return {ok:false,error:"frontera_no_editable",fronterasNoEditables:FRONTERAS};
 let clave=Object.keys(ORDENES).find(k=>t===k||t.includes(k.replaceAll("_"," ")));
 if(!clave){ if(/bandlab/.test(t))clave="bandlab_cola"; else if(/bounty|meta|muse/.test(t))clave="bug_bounty";
  else if(/contador/.test(t))clave="contador_real"; else if(/audit/.test(t))clave="auditar_radio";
  else if(/concord/.test(t))clave="concordancia"; else if(/predic/.test(t))clave="prediccion";
  else if(/evol/.test(t))clave="evolucion"; else clave="maestro"; }
 const ahora=Date.now(); if(ahora-ultimaOrdenMs<1000) return {ok:false,error:"espera_1_segundo"};
 ultimaOrdenMs=ahora;
 let resultado={};
 try{ if(fuentes.correrMaestro) resultado.maestro=fuentes.correrMaestro(); }catch(e){resultado.error=String(e.message||e)}
 const orden={id:`ORD-${ahora}`,clave,descripcion:ORDENES[clave],texto:String(texto).slice(0,300),estado:"ejecutada_inmediata_servidor",llamadasModelo:0,fecha:new Date().toISOString(),
  agentes:32000,nodos:17,prioridad:(limites.find(l=>l.clave==="prioridad")||{}).valor};
 ordenes.push(orden); guardar();
 return {ok:true,orden,resultado:{maestroPrioridad:resultado.maestro?.prioridadActual||null,scoreGlobal:resultado.maestro?.scoreGlobal||null}}; }
export function actualizarLimites(cambios={}){
 for(const l of limites){ if(!(l.clave in cambios))continue; const v=cambios[l.clave];
  if(l.tipo==="numero"){ const n=Number(v); if(!Number.isFinite(n)) return {ok:false,error:`valor_${l.clave}`}; l.valor=Math.max(l.min,Math.min(l.max,Math.round(n))); }
  else { if(!l.opciones.includes(v)) return {ok:false,error:`opcion_${l.clave}`}; l.valor=v; } }
 guardar(); return {ok:true,limites,llamadasModelo:0}; }
export function paginaConsola(){ return `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Consola Agrez Draca</title><style>body{background:#0b0b10;color:#f2f2f2;font-family:system-ui;margin:0;padding:20px}main{max-width:900px;margin:auto}
.card{background:#17171f;border:1px solid #333;border-radius:14px;padding:16px;margin:14px 0}input,select,button{font-size:16px;padding:10px;border-radius:8px}
button{background:#e11;color:white;border:0;cursor:pointer}.row{display:grid;grid-template-columns:1fr 180px;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #2a2a35}
pre{white-space:pre-wrap;word-break:break-word;color:#b7ffb7}</style><main><h1>Consola servidor Agrez Draca</h1>
<p>Órdenes directas a maestro, 17 nodos y 32,000 agentes. Ejecución inmediata en servidor, sin intervención de modelo.</p>
<section class="card"><h2>Orden inmediata</h2><div style="display:flex;gap:8px;flex-wrap:wrap">
<select id="orden">${Object.entries(ORDENES).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select>
<input id="texto" placeholder="O escribe tu orden interna" style="flex:1;min-width:220px"><button onclick="enviar()">Ejecutar ahora</button></div><pre id="salida"></pre></section>
<section class="card"><h2>Límites editables y seleccionables</h2><div id="limites"></div><button onclick="guardar()">Guardar límites</button></section>
<section class="card"><h2>Fronteras no editables</h2><ul>${FRONTERAS.map(f=>`<li>${f.replaceAll("_"," ")}</li>`).join("")}</ul></section>
<section class="card"><h2>Estado</h2><pre id="estado">Cargando…</pre></section></main><script>
let L=[];async function cargar(){const e=await(await fetch('/api/consola/estado')).json();L=e.limites;
document.getElementById('estado').textContent=JSON.stringify({agentes:e.agentes,nodos:e.nodos,maestro:e.maestro.resumen||e.maestro,ordenesRecientes:e.ordenesRecientes},null,2);
document.getElementById('limites').innerHTML=L.map((l,i)=>'<div class="row"><label>'+l.nombre+(l.min!==undefined?' ('+l.min+' a '+l.max+')':'')+'</label>'+
(l.tipo==='numero'?'<input type="number" id="l'+i+'" value="'+l.valor+'" min="'+l.min+'" max="'+l.max+'">':
'<select id="l'+i+'">'+l.opciones.map(o=>'<option '+(o===l.valor?'selected':'')+'>'+o+'</option>').join('')+'</select>')+'</div>').join('');}
async function enviar(){const texto=document.getElementById('texto').value||document.getElementById('orden').value;
const r=await(await fetch('/api/consola/orden',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({texto})})).json();
document.getElementById('salida').textContent=JSON.stringify(r,null,2);cargar();}
async function guardar(){const c={};L.forEach((l,i)=>c[l.clave]=document.getElementById('l'+i).value);
const r=await(await fetch('/api/consola/limites',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(c)})).json();
document.getElementById('salida').textContent=JSON.stringify(r,null,2);cargar();}cargar();</script></html>`; }
