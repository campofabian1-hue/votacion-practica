// catalog-create-order — IntiQara. Re-valida ítems contra el catálogo, guarda/recupera al cliente (cédula primero,
// luego teléfono; nunca duplica) y crea el pedido PENDIENTE en el KV.
// (El plan gratuito de Kapso permite 5 functions: el upsert de cliente vive aquí.)
// Si algún ítem es inválido responde 409 y NO crea el pedido. Devuelve los medios de pago oficiales.
//__COMMON__
const MEDIOS_DE_PAGO = [
  { medio: "Nequi", tipo: "transferencia", numeros: ["3165852506"], titular: "Franco Stiven Melo" },
  { medio: "Daviplata", tipo: "transferencia", numeros: ["3165852506"], titular: "Natalia Melo" },
  { medio: "Bancolombia (Ahorros)", tipo: "transferencia", numeros: ["91239005280"], titular: "Franco Stiven Melo" },
  { medio: "Llave Davivienda", tipo: "transferencia", numeros: ["@davi3166559737"], titular: "Nathalia Melo" },
  { medio: "Link de pago (tarjeta débito y crédito)", tipo: "enlace", instruccion: "Un asesor le envía el link de pago." },
  { medio: "Addi y Sistecredito", tipo: "enlace", instruccion: "Un asesor le envía el enlace de pago con Addi o Sistecredito." },
  { medio: "Contraentrega", tipo: "contraentrega", instruccion: "Debe enviar por anticipado $25.000 del valor del envío. El envío no está incluido en el valor de los productos." },
];

// Aviso al asesor por WhatsApp (pedido nuevo o traspaso). El asesor es un número distinto al del bot.
const ASESOR_WA = "573216808914";
const PLANTILLA_ASESOR = "traspaso_asesor"; // plantilla de utilidad: llega aunque el asesor no haya escrito en 24 h
const WA_PHONE_NUMBER_ID = "__WA_PHONE_NUMBER_ID__"; // número de WhatsApp del bot (lo pone build.py)
async function avisarAsesor(env, order) {
  const lineas = (order.lineas || []).map(l => `${l.ref} ${l.color || ""} x${l.cantidad}`).join(", ");
  const resumen = `Pedido nuevo ${order.number} de ${order.customer.name}, ciudad ${order.customer.city}. Productos: ${lineas}. Total: ${order.total_texto || order.total_productos}`;
  return enviarAsesor(env, order.whatsapp || order.customer.phone, resumen);
}

async function enviarWhatsApp(env, mensaje) {
  return fetch(`https://api.kapso.ai/meta/whatsapp/v24.0/${WA_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: { "X-API-Key": env.KAPSO_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ messaging_product: "whatsapp", to: ASESOR_WA, ...mensaje }),
  });
}

// Atención del asesor: lunes a sábado de 8 a. m. a 6 p. m., hora Colombia (no contempla festivos).
function horarioAsesor(ahora = Date.now()) {
  const d = new Date(ahora - 5 * 3600 * 1000);
  const dia = d.getUTCDay(), hora = d.getUTCHours(); // 0 = domingo
  if (dia !== 0 && hora >= 8 && hora < 18) return { en_horario: true };
  const cuando = dia !== 0 && hora < 8 ? "hoy"
    : (dia === 6 || dia === 0) ? (dia === 0 ? "mañana" : "el lunes") : "mañana";
  return { en_horario: false, mensaje_cliente: `¡Gracias por escribirnos! 🤎 Nuestro equipo descansa en este momento y le responderá ${cuando} desde las 8:00 a. m. en este chat. Mientras tanto, puedo mostrarle diseños y dejar listo su pedido.` };
}

// El teléfono ya va en su propia línea del aviso: se quita si el resumen lo repite.
function quitarTelefono(resumen) {
  return String(resumen || "")
    .replace(/\s*(tel[eé]fono|celular|whatsapp|n[uú]mero)( del cliente)?\s*:?\s*\+?(57[\s-]?)?3\d{2}[\s-]?\d{3}[\s-]?\d{4}\.?/gi, "")
    .replace(/\s*\+?(57)?3\d{9}\b\.?/g, "");
}

// Primero la plantilla; si Meta aún no la aprueba, texto libre (solo llega dentro de la ventana de 24 h).
async function enviarAsesor(env, telefono, resumen) {
  if (!env.KAPSO_API_KEY) return "no_configurado"; // falta el secreto KAPSO_API_KEY en esta función
  const tel = cleanPhone(telefono) || "desconocido";
  const linea = quitarTelefono(resumen).replace(/\s+/g, " ").trim().slice(0, 700) || "Sin resumen";
  try {
    let r = await enviarWhatsApp(env, { type: "template", template: { name: PLANTILLA_ASESOR, language: { code: "es" },
      components: [{ type: "body", parameters: [{ type: "text", text: tel }, { type: "text", text: linea }] }] } });
    if (r.ok) return "enviado";
    r = await enviarWhatsApp(env, { type: "text", text: { body: `Un cliente necesita un asesor.\nTeléfono: +${tel}\nResumen: ${linea}` } });
    return r.ok ? "enviado_texto" : "error_" + r.status;
  } catch (e) { return "error_red"; }
}

function cleanId(s) { return String(s || "").replace(/[^0-9A-Za-z]/g, "").toUpperCase(); }
function cleanPhone(s) { return String(s || "").replace(/\D/g, ""); }

async function upsertCustomer(env, c, phone) {
  const ident = cleanId(c.identification), ph = cleanPhone(phone);
  let id = null, matchedBy = null;
  if (ident) { id = await env.KV.get("cust:id:" + ident); if (id) matchedBy = "identification"; }
  if (!id && ph) { id = await env.KV.get("cust:phone:" + ph); if (id) matchedBy = "phone"; }
  const created = !id;
  if (created) id = crypto.randomUUID();
  const prev = created ? {} : (await env.KV.get("cust:" + id, { type: "json" })) || {};
  const rec = { ...prev, id, name: c.name || prev.name || "", identification: ident || prev.identification || "",
    phone: ph || prev.phone || "", email: c.email || prev.email || "", city: c.city || prev.city || "",
    shipping_address: c.address || prev.shipping_address || "", updated_at: new Date().toISOString(),
    created_at: prev.created_at || new Date().toISOString() };
  await env.KV.put("cust:" + id, JSON.stringify(rec));
  if (rec.identification) await env.KV.put("cust:id:" + rec.identification, id);
  if (rec.phone) await env.KV.put("cust:phone:" + rec.phone, id);
  return { customer_id: id, matched_by: matchedBy, created };
}

function orderNumber() {
  const d = new Date(Date.now() - 5 * 3600 * 1000); // hora Colombia
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  const rnd = crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase();
  return "IQ-" + ymd + "-" + rnd;
}

async function handler(request, env) {
  try {
    const { raw, body } = await readBody(request);
    if (!body) return Response.json({ error: "json_invalido" }, { status: 400 });
    if (body.accion === "avisar_asesor") {
      const horario = horarioAsesor();
      const resumen = horario.en_horario ? body.resumen : "(Fuera de horario) " + (body.resumen || "");
      return Response.json({ aviso_asesor: await enviarAsesor(env, contextPhone(raw), resumen), ...horario });
    }
    if (!env.KV) return Response.json({ error: "kv_no_disponible" }, { status: 500 });
    const c = body.customer || {};
    const faltan = ["name", "identification", "city", "address"].filter(k => !String(c[k] || "").trim());
    if (faltan.length) return Response.json({ error: "datos_cliente_incompletos", faltan }, { status: 400 });

    const q = await quote(body.tipo, body.items);
    if (q.status !== 200) return Response.json(q.body, { status: q.status });

    const phone = c.phone || contextPhone(raw);
    const cust = await upsertCustomer(env, c, phone);
    const number = orderNumber();
    const order = {
      id: number, number, status: "pendiente_pago_y_confirmacion",
      created_at: new Date().toISOString(),
      customer_id: cust.customer_id,
      customer: { name: c.name, identification: c.identification, phone, city: c.city, address: c.address },
      whatsapp: contextPhone(raw),
      ...q.body, ok: undefined,
      payment_method_hint: body.payment_method_hint || "",
      notes: body.notes || "",
    };
    await env.KV.put("order:" + number, JSON.stringify(order));
    const aviso_asesor = await avisarAsesor(env, order);
    const idx = (await env.KV.get("orders:index", { type: "json" })) || [];
    idx.unshift(number); await env.KV.put("orders:index", JSON.stringify(idx.slice(0, 1000)));

    return Response.json({
      order_id: number, number, customer_id: cust.customer_id, customer_matched_by: cust.matched_by, customer_created: cust.created, total: q.body.total_productos, total_texto: q.body.total_texto, currency: MONEDA,
      lineas: q.body.lineas, envio: q.body.envio, requiere_asesor: q.body.requiere_asesor,
      status: order.status, public_url: null, payment_link: null, aviso_asesor,
      medios_de_pago: MEDIOS_DE_PAGO,
      instrucciones_pago: "Transferir el valor de los productos a uno de los medios de pago y enviar el comprobante por este chat. El costo de envío lo confirma un asesor.",
    }, { status: 201 });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
