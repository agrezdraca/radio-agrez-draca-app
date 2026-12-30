// Nodo 17 criterio BandLab (orden Agrez 2026-12-30 12:44 CST).
// Bucle determinista cada 10 minutos en servidor, 0 llamadas modelo.
// No entra a BandLab, no envia mensajes, no guarda CLABE: prepara cola,
// clasificacion y mensaje completo para la corrida modelo cada 12 horas.
import { createHash } from "node:crypto";

const INTERVALO_MS = 600000;
const PRECIOS = {
  mx: "100/200/400/700 MXN (prueba/semana/mes/destacado)",
  latam: "7/20/45/65 USD (prueba/semana/mes/destacado)",
  us_eu: "10/30/70/98 USD (trial/week/month/featured)",
  asia: "15/45/105/147 USD (trial/week/month/featured)",
  br: "R$39/109/249/359 (teste/semana/mes/destaque)",
  en_base: "5/15/35/49 USD (trial/week/month/featured)",
};
const RECHAZOS = new Set(["lewaxs13","the seagulls of deaf","eliasx","luca x joan","scary gary","duane williams","bbulletz","bad savage","dazzlebeats","funkmaker","five reasons to be weird","bleak theory"]);
let db = null, timer = null;
const estado = { version:"nodo-17-criterio-bandlab-20261230", nodo:17, nombre:"Criterio BandLab", intervaloMinutos:10, llamadasModelo:0, enviosServidor:0, loginBandLabServidor:false, corridas:0, ultimaCorrida:null, proximaCorrida:null, cola:0, listasParaModelo12h:0, porClase:{}, score:88, aprendizajes:0 };

function hash(s){ return createHash("sha256").update(String(s)).digest("hex"); }
export function clasificarCriterio({persona="",hilo="",contexto="",texto="",idioma="",pais=""}={}){
  const t = String(texto).toLowerCase();
  const p = String(persona).toLowerCase().trim();
  let clase = "duda";
  if (RECHAZOS.has(p) || /\b(no thanks|no thank|not interested|no me interesa|no gracias|stop|unsubscribe)\b/.test(t)) clase="rechazo";
  else if (/\b(pay|paid|payment|pagar|pago|clabe|transfer|comprobante|how do i pay|como pago|cómo pago)\b/.test(t)) clase="proceso_pago";
  else if (/\b(yes please|yes|si|sí|quiero|interested|me interesa|send me|mandame|mándame|two songs|2 songs|dos canciones)\b/.test(t)) clase="interes_alto";
  else if (/\b(price|how much|precio|cuanto|cuánto|cost|costo|what do i get|que recibo|qué recibo)\b/.test(t)) clase="precio";
  else if (/\b(maybe|quizas|quizás|later|luego|think|pensar|budget|presupuesto|no money|sin dinero)\b/.test(t)) clase="interes_medio";
  else if (t.trim()) clase="interes_tibio";
  const zona = pais==="MX"?"mx":pais==="BR"?"br":["US","CA","GB","ES","DE","FR","IT","PL"].includes(pais)?"us_eu":["MX","CO","AR","CL","PE","VE","EC","GT","CU","BO","DO","HN","PY","SV","NI","CR","PA","UY"].includes(pais)?"latam":pais?"asia":(idioma==="es"?"latam":"en_base");
  const prioridad = {proceso_pago:100,interes_alto:90,precio:80,interes_medio:60,duda:50,interes_tibio:40,rechazo:0}[clase];
  const clave = hash([p,hilo,contexto,t].join("|"));
  const precio = PRECIOS[zona];
  const mensaje = idioma==="es"
    ? `Gracias por responder. Radio Agrez Draca es exposicion programada para tu cancion en una radio en vivo 24/7, con precio por zona: ${precio}. La prueba siempre es pagada. Para empezar enviame MP3 o enlace de YouTube, cancion elegida, pais y ciudad y horario preferido. Si te interesa, en este hilo privado te paso la CLABE para pagar: [CLABE_PRIVADA_AL_ENVIAR]. Siguiente paso: dime paquete y cancion y te lo dejo programado.`
    : `Thanks for replying. Radio Agrez Draca is scheduled exposure for your song on a live 24/7 radio, priced by zone: ${precio}. The trial is always paid. To start, send me the MP3 or YouTube link, chosen song, country and city, and preferred schedule. If you are interested, I will send the payment CLABE here in this private thread: [CLABE_PRIVADA_AL_ENVIAR]. Next step: tell me the package and song and I will schedule it.`;
  return {clave,persona,hilo,contexto,clase,zona,idioma:idioma||(zona==="mx"||zona==="latam"?"es":"en"),precio,prioridad,mensajeCompleto:clase==="rechazo"?"":mensaje,marcadorClabe:clase==="rechazo"?"":"[CLABE_PRIVADA_AL_ENVIAR]",listaParaModelo12h:clase!=="rechazo"};
}
function asegurarTabla(){
  if(!db) return;
  db.exec(`CREATE TABLE IF NOT EXISTS criterio_bandlab(
    clave TEXT PRIMARY KEY, persona TEXT, hilo TEXT, contexto TEXT, clase TEXT,
    zona TEXT, idioma TEXT, precio TEXT, prioridad INTEGER, mensaje TEXT,
    estado TEXT DEFAULT 'lista_modelo_12h', score INTEGER DEFAULT 88,
    creado_ms INTEGER, actualizado_ms INTEGER)`);
}
export function encolarCriterio(item){
  const c = clasificarCriterio(item); asegurarTabla();
  if(db){
    const ahora=Date.now();
    db.prepare(`INSERT INTO criterio_bandlab(clave,persona,hilo,contexto,clase,zona,idioma,precio,prioridad,mensaje,estado,score,creado_ms,actualizado_ms)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(clave) DO UPDATE SET actualizado_ms=excluded.actualizado_ms,prioridad=excluded.prioridad`)
      .run(c.clave,c.persona,c.hilo,c.contexto,c.clase,c.zona,c.idioma,c.precio,c.prioridad,c.mensajeCompleto,c.listaParaModelo12h?"lista_modelo_12h":"cerrada_rechazo",88,ahora,ahora);
  }
  return c;
}
export function correrNodoCriterio(){
  asegurarTabla(); estado.corridas++; estado.ultimaCorrida=new Date().toISOString();
  estado.proximaCorrida=new Date(Date.now()+INTERVALO_MS).toISOString();
  if(db){
    const filas=db.prepare("SELECT clase,COUNT(*) n FROM criterio_bandlab GROUP BY clase").all();
    estado.porClase=Object.fromEntries(filas.map(f=>[f.clase,Number(f.n)]));
    estado.cola=Number(db.prepare("SELECT COUNT(*) n FROM criterio_bandlab").get().n);
    estado.listasParaModelo12h=Number(db.prepare("SELECT COUNT(*) n FROM criterio_bandlab WHERE estado='lista_modelo_12h'").get().n);
    // Evolucion determinista: proceso pago y alto suben score, rechazo cierra.
    db.exec("UPDATE criterio_bandlab SET score=MIN(100,score+1) WHERE clase IN ('proceso_pago','interes_alto')");
    estado.aprendizajes=estado.listasParaModelo12h;
  }
  return estadoCriterio();
}
export function estadoCriterio(){
  return {ok:true,live:true,...estado,agentesBase:32000,nodosAgentes:16,nodoCriterio:17,nodosTotales:17,
    funciones:["cola_criterio","clasificar_interes","mensaje_completo_idioma_zona","deduplicar_hash","memoria_lugares","score_evolucion","priorizar_proceso_pago","tareas_listas_modelo_12h"],
    limites:{sinLoginBandLab:true,sinEnviosServidor:true,sinSpam:true,sinCuentasAlternas:true,sinSimularAudienciaPaisIpSesion:true,clabeRegistrada:false}};
}
export function arrancarNodoCriterio({database=null}={}){
  db=database; asegurarTabla(); correrNodoCriterio();
  if(timer) clearInterval(timer);
  timer=setInterval(()=>{try{correrNodoCriterio();}catch(e){console.error("criterio",e);}},INTERVALO_MS);
  if(timer.unref) timer.unref();
  return estadoCriterio();
}
