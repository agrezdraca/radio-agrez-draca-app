// Motor invisible de predicción de búsquedas de interés de Agrez Draca.
// No toca diseño, estructura ni contenido visible de ninguna página.
// Solo ordena intención de búsqueda hacia landings reales ya existentes,
// para alimentar router interno, llms.txt, sitemap, schema y auditorías SEO.
// Sin páginas puerta, texto oculto, clics fabricados ni promesas de posición.

const RADIO = "https://radio.agrezdraca.dpdns.org/";
const RAIZ = "https://agrezdraca.dpdns.org";

const CLUSTERS = [
  { id: "radio-artistas", landing: RADIO, base: 100,
    es: ["promocionar mi canción en radio", "radio para artistas independientes", "exposición para músicos metal", "poner mi canción en radio online", "publicidad para artistas de metal"],
    en: ["promote my song on radio", "radio for independent artists", "metal music promotion radio", "get my song on online radio", "music marketing for metal artists"] },
  { id: "guturales", landing: `${RAIZ}/clases`, base: 92,
    es: ["cómo hacer guturales", "clases de guturales online", "técnica vocal deathcore", "tunnel throat tutorial español", "aprender voces extremas"],
    en: ["how to do deathcore vocals", "extreme vocal lessons online", "tunnel throat tutorial", "deathcore vocal technique", "learn guttural vocals"] },
  { id: "libros", landing: `${RAIZ}/libros-agrez-draca`, base: 84,
    es: ["libro arquitectura del gutural", "premoniciones de arte y voces fantásticas", "libro de técnica vocal extrema", "libros de deathcore en español"],
    en: ["guttural vocal technique book", "extreme vocals book", "deathcore singing book"] },
  { id: "covers", landing: "https://covers.agrezdraca.dpdns.org/", base: 88,
    es: ["covers deathcore en español", "infant annihilator en español", "covers de metal extremo español", "agrez draca covers"],
    en: ["deathcore covers in spanish", "infant annihilator spanish cover", "extreme metal covers"] },
  { id: "marketing", landing: `${RAIZ}/empresas`, base: 90,
    es: ["asesor de marketing online para artistas", "marketing musical para bandas de metal", "promoción de música independiente", "consultor de marketing musical"],
    en: ["music marketing consultant", "online marketing advisor for artists", "metal band promotion"] },
  { id: "marca", landing: RADIO, base: 96,
    es: ["agrez draca", "radio agrez draca", "agrez draca deathcore español", "agrez draca celaya"],
    en: ["agrez draca", "agrez draca radio", "agrez draca deathcore"] },
];

const INTENCION = [
  ["precio", 18], ["cuánto cuesta", 18], ["comprar", 16], ["contratar", 16],
  ["clases", 14], ["online", 10], ["en español", 12], ["tutorial", 10],
  ["price", 18], ["cost", 16], ["buy", 16], ["hire", 16], ["lessons", 14],
];

const MERCADOS = {
  mx: { idioma: "es", precio: "100/200/400/700 MXN", impulso: 12 },
  latam: { idioma: "es", precio: "7/20/45/65 USD", impulso: 8 },
  us: { idioma: "en", precio: "10/30/70/98 USD", impulso: 14 },
  eu: { idioma: "en", precio: "10/30/70/98 USD", impulso: 12 },
  asia: { idioma: "en", precio: "15/45/105/147 USD", impulso: 9 },
  base: { idioma: "es", precio: "5/15/35/49 USD", impulso: 0 },
};

function puntuar(consulta, cluster, mercado) {
  let score = cluster.base + (MERCADOS[mercado]?.impulso || 0);
  const q = consulta.toLowerCase();
  for (const [palabra, puntos] of INTENCION) if (q.includes(palabra)) score += puntos;
  if (q.includes("agrez")) score += 10;
  return score;
}

export function predecirBusquedas({ mercado = "base", limite = 50 } = {}) {
  const m = MERCADOS[mercado] ? mercado : "base";
  const idioma = MERCADOS[m].idioma;
  const filas = [];
  for (const cluster of CLUSTERS) {
    for (const consulta of cluster[idioma] || cluster.es) {
      filas.push({
        consulta,
        cluster: cluster.id,
        landing: cluster.landing,
        mercado: m,
        idioma,
        precioZona: MERCADOS[m].precio,
        score: puntuar(consulta, cluster, m),
        accion: "verificar posición de esta sesión, traducción completa, precio de zona y CTA a radio en la landing real",
      });
    }
  }
  return filas.sort((a, b) => b.score - a.score).slice(0, Math.max(1, Math.min(200, limite)));
}

export function estadoPrediccion() {
  return {
    ok: true,
    motor: "prediccion-busquedas-agrez-draca",
    tocaDiseno: false,
    tocaEstructuraVisible: false,
    clusters: CLUSTERS.map((c) => c.id),
    mercados: Object.keys(MERCADOS),
    ejemploMx: predecirBusquedas({ mercado: "mx", limite: 5 }),
    ejemploUs: predecirBusquedas({ mercado: "us", limite: 5 }),
  };
}
