// ---- Común IntiQara (se inyecta en cada function al construir) ----
const CATALOG = /*__CATALOG__*/[];
const MONEDA = "COP";

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

function findProduct(ref) {
  const r = normalize(ref);
  return CATALOG.find(p => normalize(p.ref) === r) || null;
}

// Colores que el bot puede ofrecer: los del catálogo menos los agotados en la tienda.
function coloresDisponibles(p) {
  return (p.colores || []).filter(c => !(p.colores_agotados || []).includes(c));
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

// Valida y cotiza ítems contra el catálogo. Nunca inventa stock (el catálogo no lo tiene).
function quote(tipo, items) {
  if (tipo !== "detal" && tipo !== "mayor") return { status: 400, body: { error: "tipo_invalido", detail: "tipo debe ser 'detal' o 'mayor'" } };
  if (!Array.isArray(items) || !items.length) return { status: 400, body: { error: "items_requeridos" } };
  const lineas = [], invalidos = [];
  for (const it of items) {
    const p = findProduct(it && it.ref);
    const cantidad = parseInt(it && it.cantidad, 10);
    if (!p) { invalidos.push({ ref: it && it.ref, motivo: "referencia_no_existe" }); continue; }
    if (!(cantidad >= 1 && cantidad <= 500)) { invalidos.push({ ref: p.ref, motivo: "cantidad_invalida" }); continue; }
    if (p.agotado) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: "producto no disponible por el momento" }); continue; }
    let color = String((it && it.color) || "").trim();
    let colorPorConfirmar = false;
    if (p.colores && p.colores.length) {
      const c = normalize(color);
      const match = c && (p.colores.find(x => normalize(x) === c)
        || p.colores.find(x => normalize(x).includes(c) || c.includes(normalize(x))));
      if (!match) { invalidos.push({ ref: p.ref, motivo: color ? "color_no_disponible" : "color_requerido", colores_disponibles: coloresDisponibles(p) }); continue; }
      if ((p.colores_agotados || []).includes(match)) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: "producto no disponible por el momento", color: match }); continue; }
      color = match;
    } else {
      colorPorConfirmar = true; // morrales: colores sin cargar en el catálogo
    }
    let unit = p.precio_detal;
    if (tipo === "mayor") {
      if (p.precio_mayor == null) { invalidos.push({ ref: p.ref, motivo: "sin_precio_mayor", detalle: "Un asesor define el precio por mayor de esta referencia." }); continue; }
      unit = p.precio_mayor;
    }
    lineas.push({ id: p.ref, ref: p.ref, nombre: p.ref + " (" + p.categoria + ")", color, color_por_confirmar: colorPorConfirmar,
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
