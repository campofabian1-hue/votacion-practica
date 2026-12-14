// catalog-search-products — IntiQara
// Kapso Function (Cloudflare Worker). Sin `export`: Kapso invoca handler(request, env).
// El catálogo está embebido (fuente de verdad: data/catalogo.json -> tools/build_search_function.py).

const CATALOG = /*__CATALOG__*/[];

const MAX_LIMIT = 30; // tope defensivo (mismo criterio que con Alegra)
const DEFAULT_LIMIT = 8;

const STOPWORDS = new Set(["busco","quiero","necesito","un","una","unos","unas","el","la","los","las","de","del","para",
  "que","con","y","o","en","me","mi","por","favor","algo","tienen","hay","color","modelo","bolso","bolsos"]);

// Grupos de sinónimos del dominio (todo normalizado: minúsculas, sin acentos).
const SYNONYM_GROUPS = [
  ["tote","shopper"],
  ["bandolera","crossbody","messenger","cruzado","cruzada","manos libres","manoslibres"],
  ["riñonera","waist bag","belt bag","canguro","rinonera"],
  ["mochila","backpack","morral"],
  ["cartera","wallet","billetera","monedero"],
  ["cosmetiquera","neceser","cosmetic bag","necesser"],
  ["cuero","piel","leather","genuino"],
  ["sintetico","eco-cuero","ecocuero","pu"],
  ["lona","canvas"],
  ["negro","black"],
  ["cafe","marron","brown","moka","chocolate"],
  ["rojo","red","coral"],
  ["azul","blue","marino"],
  ["blanco","white"],
  ["camel","cognac","caramelo"],
  ["verde","green","menta","militar"],
  ["gris","gray","grey","plateado"],
  ["rosado","rosa","pink"],
  ["amarillo","yellow","mostaza"],
  ["beige","crema","arena","topo","taupe"],
  ["hombre","caballero"],
  ["viaje","travel","maleta"],
  ["portatil","laptop","notebook","computador","computadora","pc"],
];

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

const GROUPS = SYNONYM_GROUPS.map(g => g.map(normalize));

function expandTerm(term) {
  const t = normalize(term);
  const out = new Set([t]);
  for (const g of GROUPS) if (g.includes(t)) g.forEach(x => out.add(x));
  return [...out];
}

// Une las frases de varias palabras ("manos libres") antes de tokenizar.
function tokenize(query) {
  let q = normalize(query);
  const phrases = [];
  for (const g of GROUPS) for (const s of g) if (s.includes(" ") && q.includes(s)) { phrases.push(s); q = q.replace(s, " "); }
  const words = q.split(" ").filter(w => w && !STOPWORDS.has(w));
  return [...phrases, ...words];
}

function haystack(p) {
  return normalize([p.ref, p.categoria, p.linea, p.notas, p.slogan, p.material, (p.colores || []).join(" ")].join(" "));
}

function hasWord(hay, term) {
  // coincidencia por palabra completa (evita que "pu" case dentro de "pulsera")
  const re = new RegExp("(^|[^a-z0-9])" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)");
  return re.test(hay);
}

// Colores que la tienda muestra disponibles (según la última sincronización de tools/sync_inventario.py).
function coloresDisponibles(p) {
  if (!p.sitio) return [];
  return p.sitio.colores.filter(c => c.disponible).map(c => c.color);
}

function toProduct(p) {
  return {
    id: p.ref,
    name: p.ref + " (" + p.categoria + ")",
    reference: p.ref,
    price: p.precio_detal,
    price_wholesale: p.precio_mayor, // null = el catálogo no trae precio por mayor
    currency: "COP",
    in_stock: !p.agotado && coloresDisponibles(p).length > 0, // según la tienda; nunca se envían cantidades
    color: coloresDisponibles(p), // solo colores disponibles en la tienda
    colors_pending: false,
    material: p.material,
    dimensions_cm: p.medidas_cm,
    description: [p.slogan, p.notas].filter(Boolean).join(". "),
    para_portatil: p.para_portatil === true, // confirmado: compartimento para computador portátil
    descripcion_tienda: p.descripcion_tienda || "", // ficha de intiqara.com: medidas, capacidad de computador, etc.
    image_url: p.foto || null, // foto principal en intiqara.com (HTTPS)
    fotos_por_color: p.fotos_color || {}, // foto frontal por color, cuando existe
  };
}

function search(query, limit) {
  const cap = Math.min(Math.max(parseInt(limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);
  const phrase = normalize(query);
  const tokens = tokenize(query);
  let scored = [];

  for (const p of CATALOG) {
    const hay = haystack(p);
    let score = 0;
    if (phrase && hay.includes(phrase)) score += 100; // frase literal
    let matched = 0;
    for (const tok of tokens) {
      if (expandTerm(tok).some(v => hasWord(hay, v))) matched++;
    }
    score += matched * 10;
    if (tokens.length && matched === tokens.length) score += 5; // cumple todas las palabras
    if (score > 0) scored.push({ p, score, matched });
  }
  if (!tokens.length && !phrase) scored = CATALOG.map(p => ({ p, score: 1, matched: 0 }));

  scored.sort((a, b) => b.score - a.score || a.p.precio_detal - b.p.precio_detal);
  // Solo productos disponibles en la tienda. Un producto agotado o fuera de la tienda
  // solo se devuelve (in_stock false, sin colores) si el cliente nombra su referencia exacta,
  // para que el bot responda "producto no disponible por el momento".
  // Si piden morral/bolso para portátil o computador, solo las referencias confirmadas (para_portatil).
  if (tokens.some(t => expandTerm(t).includes("portatil")) || (phrase && / portatil | computador | laptop /.test(` ${phrase} `))) {
    const ya = new Set(scored.map(s => s.p.ref));
    scored = scored.filter(s => s.p.para_portatil === true)
      .concat(CATALOG.filter(p => p.para_portatil === true && !ya.has(p.ref)).map(p => ({ p, score: 1, matched: 0 })));
  }
  const inStock = scored
    .filter(s => s.p.agotado === false || s.p.agotado === undefined || (phrase && ` ${phrase} `.includes(` ${normalize(s.p.ref)} `)))
    .map(s => toProduct(s.p));
  return {
    count: Math.min(inStock.length, cap),
    products: inStock.slice(0, cap),
    total_matches: inStock.length,
  };
}

async function handler(request, env) {
  let raw;
  try { raw = await request.json(); } catch (e) {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }
  const body = raw && raw.input ? raw.input : raw; // Kapso envuelve en {input, execution_context}
  if (!body || typeof body.query !== "string" || !body.query.trim()) {
    return Response.json({ error: "query_required" }, { status: 400 });
  }
  try {
    return Response.json(search(body.query, body.limit), { status: 200 });
  } catch (e) {
    return Response.json({ error: "internal_error", message: String(e && e.message || e) }, { status: 500 });
  }
}
