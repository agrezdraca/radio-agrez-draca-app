// Registro determinista del cuadro en el servidor externo propio.
// Orden de Agrez 2026-12-27: agentes indicados repartidos en reales y
// externos, cuadro registrado fuera del proceso interno, bucle al 100%
// sin alterar los valores ya editados.
//
// Honestidad de estados: "indicado" es el valor pedido (10,000,000),
// "registrado" son rangos en cuadro-registro.json, "real activo" son solo
// los carriles/agentes/nodos ya existentes y "externo en espera" no corre,
// no tiene cuentas ni personas. Este modulo no crea trafico ni agentes.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const registro = JSON.parse(
  readFileSync(new URL("./cuadro-registro.json", import.meta.url), "utf8"),
);

function verificar() {
  const filas = registro.filas;
  const suma = filas.reduce((a, f) => a + f.cantidadIndicada, 0);
  let continuo = filas.length > 0 && filas[0].rango[0] === 1;
  for (let i = 1; i < filas.length && continuo; i++) {
    continuo = filas[i].rango[0] === filas[i - 1].rango[1] + 1;
  }
  const ultimo = filas.length ? filas[filas.length - 1].rango[1] : 0;
  const sha = createHash("sha256")
    .update(JSON.stringify(filas, Object.keys(filas[0] || {}).sort()))
    .digest("hex");
  return {
    ok: suma === registro.conteos.indicado && continuo &&
      ultimo === registro.conteos.indicado,
    suma,
    continuo,
    ultimo,
    // El hash canonico del generador vive en el registro; aqui solo se
    // expone para comparacion, el bucle verifica suma y continuidad.
    sha256Filas: registro.sha256Filas,
    shaLocal: sha,
  };
}

let bucle = { activo: false, porcentaje: 100, vueltas: 0, ultimaVerificacion: null, ok: null };
let temporizador = null;

// Bucle al 100%: verificacion determinista cada 60 s dentro de cuota,
// sin modelo, sin red y sin tocar los valores editados del cuadro.
export function arrancarBucleCuadro() {
  if (temporizador) return bucle;
  const vuelta = () => {
    const v = verificar();
    bucle = {
      activo: true,
      porcentaje: 100,
      vueltas: bucle.vueltas + 1,
      ultimaVerificacion: new Date().toISOString(),
      ok: v.ok,
    };
  };
  vuelta();
  temporizador = setInterval(vuelta, 60_000);
  if (temporizador.unref) temporizador.unref();
  return bucle;
}

export function estadoCuadro() {
  const v = verificar();
  return {
    ok: v.ok,
    version: registro.version,
    cuadro: registro.cuadro,
    conteos: registro.conteos,
    estados: registro.estados,
    filas: registro.filas.length,
    verificacion: { suma: v.suma, continuo: v.continuo, ultimo: v.ultimo, sha256Filas: v.sha256Filas },
    bucle,
  };
}
