// catalog-upsert-customer — IntiQara. Guarda/recupera el cliente en el KV del proyecto Kapso.
// Busca PRIMERO por cédula y después por teléfono (patrón LeoRepuestos). Nunca duplica.
//__COMMON__
function cleanId(s) { return String(s || "").replace(/[^0-9A-Za-z]/g, "").toUpperCase(); }
function cleanPhone(s) { return String(s || "").replace(/\D/g, ""); }

async function handler(request, env) {
  try {
    if (!env.KV) return Response.json({ error: "kv_no_disponible" }, { status: 500 });
    const { raw, body } = await readBody(request);
    if (!body) return Response.json({ error: "json_invalido" }, { status: 400 });
    const phone = cleanPhone(body.phone || contextPhone(raw));
    const ident = cleanId(body.identification);
    if (!phone && !ident) return Response.json({ error: "phone_o_identificacion_requerido" }, { status: 400 });

    let customerId = null, matchedBy = null;
    if (ident) { customerId = await env.KV.get("cust:id:" + ident); if (customerId) matchedBy = "identification"; }
    if (!customerId && phone) { customerId = await env.KV.get("cust:phone:" + phone); if (customerId) matchedBy = "phone"; }

    const created = !customerId;
    if (created) customerId = crypto.randomUUID();
    const prev = created ? {} : (await env.KV.get("cust:" + customerId, { type: "json" })) || {};
    // Si la cédula ya pertenece a otro cliente, se reusa ese cliente (equivalente al conflicto de duplicado).
    if (!created && matchedBy === "phone" && ident && prev.identification && prev.identification !== ident) {
      const other = await env.KV.get("cust:id:" + ident);
      if (other) { customerId = other; matchedBy = "identification_conflict"; }
    }
    const rec = {
      ...prev, id: customerId,
      name: body.name || prev.name || "",
      identification: ident || prev.identification || "",
      phone: phone || prev.phone || "",
      email: body.email || prev.email || "",
      city: body.city || prev.city || "",
      shipping_address: body.shipping_address || prev.shipping_address || "",
      updated_at: new Date().toISOString(),
      created_at: prev.created_at || new Date().toISOString(),
    };
    await env.KV.put("cust:" + customerId, JSON.stringify(rec));
    if (rec.identification) await env.KV.put("cust:id:" + rec.identification, customerId);
    if (rec.phone) await env.KV.put("cust:phone:" + rec.phone, customerId);
    return Response.json({ customer_id: customerId, matched_by: matchedBy, created }, { status: 200 });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
