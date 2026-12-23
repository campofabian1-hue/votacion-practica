// ---- Común IntiQara (se inyecta en cada function al construir) ----
const CATALOG = /*__CATALOG__*/[];
const MONEDA = "COP";
const TIENDA = "https://intiqara.com";
const MSG_NO_DISPONIBLE = "producto no disponible por el momento";

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

function findProduct(ref) {
  const r = normalize(ref);
  return CATALOG.find(p => normalize(p.ref) === r) || null;
}

// Colores que el bot puede ofrecer: solo los que la tienda muestra disponibles (según la última sincronización).
function coloresDisponibles(p) {
  if (!p.sitio) return [];
  return p.sitio.colores.filter(c => c.disponible).map(c => c.color);
}

// Consulta en vivo la variación en la tienda. Si la tienda no responde, se considera NO disponible.
async function stockEnVivo(variationId) {
  try {
    const r = await fetch(`${TIENDA}/wp-json/wc/store/v1/products/${variationId}`, { headers: { Accept: "application/json" } });
    if (!r.ok) return { ok: false };
    const d = await r.json();
    const texto = (d && d.stock_availability && d.stock_availability.text) || "";
    const m = /(\d+)/.exec(texto);
    return { ok: true, disponible: !!(d && d.is_in_stock), cantidad: m ? parseInt(m[1], 10) : null };
  } catch (e) {
    return { ok: false };
  }
}

// Desempaqueta el body de Kapso: {input, execution_context, whatsapp_context} o body plano.
async function readBody(request) {
  const raw = await request.json().catch(() => null);
  if (raw == null || typeof raw !== "object") return { raw: null, body: null };
  return { raw, body: raw.input && typeof raw.input === "object" ? raw.input : raw };
}

function contextPhone(raw) {
  if (!raw) return "";
  return (raw.whatsapp_context && raw.whatsapp_context.conversation && raw.whatsapp_context.conversation.phone_number)
    || (raw.execution_context && raw.execution_context.context && raw.execution_context.context.phone_number) || "";
}

function cop(n) { return "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

// Valida y cotiza ítems. Disponibilidad: la tienda, consultada en vivo en cada cotización y en cada pedido.
async function quote(tipo, items) {
  // Precio por mayor: lo define un asesor. El bot no cotiza por mayor.
  if (tipo === "mayor") return { status: 409, body: { error: "por_mayor_asesor", mensaje: "El precio por mayor lo confirma un asesor." } };
  if (tipo !== "detal" && tipo !== "mayor") return { status: 400, body: { error: "tipo_invalido", detail: "tipo debe ser 'detal' o 'mayor'" } };
  if (!Array.isArray(items) || !items.length) return { status: 400, body: { error: "items_requeridos" } };
  const lineas = [], invalidos = [];
  for (const it of items) {
    const p = findProduct(it && it.ref);
    const cantidad = parseInt(it && it.cantidad, 10);
    if (!p) { invalidos.push({ ref: it && it.ref, motivo: "referencia_no_existe" }); continue; }
    if (!(cantidad >= 1 && cantidad <= 500)) { invalidos.push({ ref: p.ref, motivo: "cantidad_invalida" }); continue; }
    if (!p.sitio || p.agotado) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: MSG_NO_DISPONIBLE }); continue; }
    const pedido = String((it && it.color) || "").trim();
    if (!pedido) { invalidos.push({ ref: p.ref, motivo: "color_requerido", colores_disponibles: coloresDisponibles(p) }); continue; }
    const c = normalize(pedido);
    const variante = p.sitio.colores.find(x => normalize(x.color) === c && x.disponible) || p.sitio.colores.find(x => normalize(x.color) === c);
    if (!variante) { invalidos.push({ ref: p.ref, motivo: "color_no_disponible", colores_disponibles: coloresDisponibles(p) }); continue; }
    // Validación en vivo: la tienda manda sobre la última sincronización.
    const vivo = await stockEnVivo(variante.variation_id);
    const hay = vivo.ok && vivo.disponible && (vivo.cantidad === null || vivo.cantidad >= cantidad);
    if (!hay) {
      invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: MSG_NO_DISPONIBLE, color: variante.color });
      continue;
    }
    let unit = p.precio_detal;
    if (tipo === "mayor") {
      if (p.precio_mayor == null) { invalidos.push({ ref: p.ref, motivo: "sin_precio_mayor", detalle: "Un asesor define el precio por mayor de esta referencia." }); continue; }
      unit = p.precio_mayor;
    }
    lineas.push({ id: p.ref, ref: p.ref, nombre: p.ref + " (" + p.categoria + ")", color: variante.color, color_por_confirmar: false,
      cantidad, precio_unitario: unit, subtotal: unit * cantidad });
  }
  if (invalidos.length) return { status: 409, body: { error: "items_invalidos", invalid_items: invalidos, valid_items: lineas } };
  const total = lineas.reduce((s, l) => s + l.subtotal, 0);
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  return { status: 200, body: {
    ok: true, tipo, moneda: MONEDA, lineas, unidades, total_productos: total, total_texto: cop(total),
    envio: "por confirmar con un asesor",
    requiere_asesor: tipo === "mayor",
    aviso: tipo === "mayor" ? "Precio por mayor según catálogo. Un asesor confirma el mínimo de unidades, disponibilidad y pago." : null,
  } };
}
// ---- fin común ----
