// catalog-quote-order — IntiQara. Valida referencias/colores y calcula el total (detal o mayor).
// Devuelve 409 si algún ítem no existe, no tiene ese color o no tiene precio por mayor: NO se cotiza parcial.
//__COMMON__
async function handler(request, env) {
  try {
    const { body } = await readBody(request);
    if (!body) return Response.json({ error: "json_invalido" }, { status: 400 });
    const r = await quote(body.tipo, body.items);
    return Response.json(r.body, { status: r.status });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
