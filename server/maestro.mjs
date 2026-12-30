// Agente maestro de todos los nodos (orden Agrez 2026-12-30 12:51 CST).
// Coordina 17 nodos en servidor cada 60 segundos, determinista, 0 modelo.
// Sin login cuentas, sin credenciales, sin envios externos. El acceso de
// Agrez queda solo en sistema Muse, nunca en servidor ni externo.
const INTERVALO_MS = 60000;
let db = null, timer = null, fuentes = {};
const estado = { version:"agente-maestro-nodos-20261230", maestro:true, nombre:"Agente maestro de nodos", intervaloSegundos:60, llamadasModelo:0, enviosExternos:0, loginCuentasServidor:false, credencialesServidor:false, corridas:0, ultimaCorrida:null, proximaCorrida:null, nodosCoordinados:17, agentesCoordinados:32000, scoreGlobal:88, prioridadActual:"contador_y_bandlab", decisiones:[], aprendizajesEntreNodos:0, ultimoError:null };

function seguro(fn, fallback){ try { return fn ? fn() : fallback; } catch(e){ estado.ultimoError=String(e && e.message || e); return fallback; } }
function asegurarTabla(){
  if(!db) return;
  db.exec(`CREATE TABLE IF NOT EXISTS agente_maestro(
    id INTEGER PRIMARY KEY CHECK(id=1), corridas INTEGER, score_global INTEGER,
    prioridad TEXT, decisiones TEXT, aprendizajes INTEGER, actualizado_ms INTEGER)`);
}
export function correrMaestro(){
  asegurarTabla(); estado.corridas++;
  estado.ultimaCorrida=new Date().toISOString();
  estado.proximaCorrida=new Date(Date.now()+INTERVALO_MS).toISOString();
  const agentes = seguro(fuentes.estadoAgentes, {});
  const criterio = seguro(fuentes.estadoCriterio, {});
  const procesos = seguro(fuentes.estadoProcesos, {});
  const contador = procesos.contador || agentes.contador || {};
  const nodos = agentes.nodos || {};
  const evolucion = agentes.evolucion || {};
  const bug = agentes.bugBounty || {};
  const prediccion = agentes.prediccionTrafico || agentes.prediccion || {};
  const concordancia = agentes.concordancia || {};
  const auditoria = agentes.auditoriaRadio || {};
  const scoreNodos = Number(nodos.scorePromedio || evolucion.scorePromedio || 88);
  const scoreCriterio = Number(criterio.score || 88);
  estado.scoreGlobal = Math.max(0, Math.min(100, Math.round((scoreNodos + scoreCriterio) / 2)));
  estado.nodosCoordinados = Number(nodos.totalNodos || 16) + 1;
  estado.agentesCoordinados = Number(agentes.totalRegistrado || agentes.total || 32000);
  estado.aprendizajesEntreNodos = Number(nodos.aprendizajesEntreNodos || evolucion.aprendizajesPropagados || 0) + Number(criterio.aprendizajes || 0);
  const colaPago = Number((criterio.porClase || {}).proceso_pago || 0);
  const hallazgos = Number(auditoria.hallazgosAbiertos || auditoria.hallazgos || 0);
  const candidatos = Number(bug.candidatos || 0);
  estado.prioridadActual = colaPago > 0 ? "proceso_pago_bandlab" : hallazgos > 0 ? "reparar_auditoria_radio" : candidatos > 0 ? "verificar_bug_bounty_autorizado" : "contador_y_bandlab";
  estado.decisiones = [
    {orden:1, area:"contador", decision:"mantener_maestro_unico_tiempo_real", total:contador.totalMaestro || contador.total || null, bloque:contador.blockNumber || null, avance:contador.blockProgress || null},
    {orden:2, area:"bandlab", decision:colaPago>0?"priorizar_proceso_pago_modelo_12h":"mantener_cola_criterio_cada_10_minutos", cola:Number(criterio.cola||0), listasParaModelo12h:Number(criterio.listasParaModelo12h||0)},
    {orden:3, area:"auditoria_radio", decision:hallazgos>0?"escalar_hallazgo_a_modelo":"seguir_auditoria_toda_la_cola", hallazgos},
    {orden:4, area:"bug_bounty", decision:candidatos>0?"modelo_verifica_dos_veces_antes_reportar":"seguir_programas_autorizados_sin_envios", candidatos},
    {orden:5, area:"prediccion_concordancia", decision:"mantener_rutas_y_landings_sin_clics_fabricados", rutas:Number(prediccion.rutas||concordancia.rutas||384), landings:Number(concordancia.landings||384)},
    {orden:6, area:"evolucion", decision:"propagar_aprendizajes_ganadores_entre_17_nodos", aprendizajes:estado.aprendizajesEntreNodos, scoreGlobal:estado.scoreGlobal},
    {orden:7, area:"salud_superficies", decision:"vigilar_superficies_propias_sin_tocar_diseno", trabajos:Array.isArray(procesos.trabajos)?procesos.trabajos.length:0},
  ];
  estado.resumen = {
    agentes: estado.agentesCoordinados,
    nodosAgentes: Number(nodos.totalNodos || 16),
    nodoCriterioBandLab: Number(nodos.totalNodos || 16) + 1,
    nodosTotales: Number(nodos.totalNodos || 16) + 1,
    contadorTotal: contador.totalMaestro || contador.total || null,
    contadorBloque: contador.blockNumber || null,
    contadorAvance: contador.blockProgress || null,
    colaBandLab: Number(criterio.cola || 0),
    listasParaModelo12h: Number(criterio.listasParaModelo12h || 0),
    hallazgosAuditoria: hallazgos,
    candidatosBugBounty: candidatos,
    rutasPrediccion: Number(prediccion.rutas || 384),
    landingsConcordancia: Number(concordancia.landings || 384),
  };
  if(db){
    db.prepare(`INSERT INTO agente_maestro(id,corridas,score_global,prioridad,decisiones,aprendizajes,actualizado_ms)
      VALUES(1,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET corridas=excluded.corridas,score_global=excluded.score_global,prioridad=excluded.prioridad,decisiones=excluded.decisiones,aprendizajes=excluded.aprendizajes,actualizado_ms=excluded.actualizado_ms`)
      .run(estado.corridas, estado.scoreGlobal, estado.prioridadActual, JSON.stringify(estado.decisiones), estado.aprendizajesEntreNodos, Date.now());
  }
  return estadoMaestro();
}
export function estadoMaestro(){
  return { ok:true, live:true, ...estado,
    coordina:["16_nodos_agentes_32000","nodo_17_criterio_bandlab_10_minutos","contador_maestro","auditoria_radio","bug_bounty_autorizado","prediccion_trafico","concordancia_intencion","evolucion_score","salud_superficies","cola_criterio_bandlab"],
    limites:{sinLoginCuentas:true,sinCredencialesServidor:true,sinEnviosExternos:true,sinSpam:true,sinMineria:true,sinAudienciaSimulada:true,accesoAgrezSoloSistemaClaude:true} };
}
export function arrancarMaestro({database=null, estadoAgentes=null, estadoCriterio=null, estadoProcesos=null}={}){
  db=database; fuentes={estadoAgentes,estadoCriterio,estadoProcesos}; asegurarTabla(); correrMaestro();
  if(timer) clearInterval(timer);
  timer=setInterval(()=>{try{correrMaestro();}catch(e){console.error("maestro",e);}},INTERVALO_MS);
  if(timer.unref) timer.unref();
  return estadoMaestro();
}
