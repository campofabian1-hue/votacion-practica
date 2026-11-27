// catalog-get-shipping-quote — IntiQara. Tabla de fletes embebida.
// TARIFAS vacía = la marca aún no entregó su tabla: se responde sin costo y el bot lo deja "por confirmar".
// Formato: { "pasto": { costo: 10000, dias: "1-2", transportadora: "Mensajería local" }, "*": {...} }
//__COMMON__
const TARIFAS = {};

async function handler(request, env) {
  try {
    const { body } = await readBody(request);
    if (!body || !String(body.destination_city || "").trim()) return Response.json({ error: "destination_city_requerida" }, { status: 400 });
    const ciudad = normalize(body.destination_city);
    const t = TARIFAS[ciudad] || TARIFAS["*"];
    if (!Object.keys(TARIFAS).length) return Response.json({ shipping_cost: null, reason: "tarifa_no_configurada", mensaje: "El costo y tiempo de envío los confirma un asesor." }, { status: 200 });
    if (!t) return Response.json({ shipping_cost: null, reason: "out_of_coverage" }, { status: 200 });
    return Response.json({ shipping_cost: t.costo, shipping_cost_texto: cop(t.costo), estimated_days: t.dias, carrier: t.transportadora, currency: MONEDA }, { status: 200 });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
