"""Despliega el bot IntiQara en un proyecto de Kapso (idempotente: crea o actualiza por slug).

Uso:
  python kapso/deploy.py --check      # solo lecturas: valida proyecto, modelo y número sandbox
  python kapso/deploy.py              # despliega functions, workflow, trigger y webhook de inactividad

Clave: KAPSO_API_KEY en el entorno (en la nube de Claude la inyecta el proxy; se usa un marcador).
Opcional: KAPSO_API_KEY_FOR_SECRET=<clave real> para cargar el secreto de cerrar-inactivas automáticamente.

Seguridad: se NIEGA a desplegar si el proyecto tiene workflows o functions que no son de IntiQara
(p. ej. otro cliente). Use --allow-foreign-project solo si está seguro.
"""
import argparse, json, os, secrets, sys, time, urllib.request, urllib.error, pathlib

K = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(K))
import build  # noqa: E402

BASE = "https://api.kapso.ai/platform/v1"
KEY = os.environ.get("KAPSO_API_KEY") or "proxy-injected"
WF_SLUG = "intiqara-sales-agent"
WF_NAME = "IntiQara · Asesor de ventas"
MODEL_NAME = "claude-haiku-4-5"
INACTIVITY_MIN = 8


def api(method, path, body=None, ok=(200, 201, 202, 204)):
    req = urllib.request.Request(BASE + path, method=method,
                                 data=json.dumps(body).encode() if body is not None else None,
                                 headers={"X-API-Key": KEY, "Content-Type": "application/json", "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            txt = r.read().decode() or "{}"
            return r.status, json.loads(txt)
    except urllib.error.HTTPError as e:
        txt = e.read().decode()
        if e.code in ok:
            return e.code, json.loads(txt or "{}")
        raise SystemExit(f"ERROR {method} {path} -> HTTP {e.code}: {txt[:800]}")


def all_pages(path):
    out, page = [], 1
    while True:
        sep = "&" if "?" in path else "?"
        _, d = api("GET", f"{path}{sep}page={page}&per_page=50")
        out += d.get("data", [])
        meta = d.get("meta") or {}
        if not meta or page >= int(meta.get("total_pages") or 1):
            return out
        page += 1


def pub(slug):
    """Slug publicado en Kapso: prefijo de marca para no chocar con otros clientes (La Huerta, LeoRepuestos)."""
    return "intiqara-" + slug


def guard(allow_foreign):
    fns, wfs = all_pages("/functions"), all_pages("/workflows")
    mine_f = {pub(s) for s in build.FUNCIONES}
    foreign = [f["name"] for f in fns if not f.get("slug", "").startswith("intiqara-")] + [w["name"] for w in wfs if w.get("slug") != WF_SLUG]
    print(f"Proyecto: {len(fns)} functions, {len(wfs)} workflows")
    if foreign and not allow_foreign:
        raise SystemExit("ABORTADO: este proyecto tiene recursos que no son de IntiQara: " + ", ".join(foreign[:10]) +
                         "\nCree un proyecto de Kapso para IntiQara y use su API key.")
    return fns, wfs


def resolve_model():
    models = all_pages("/provider_models")
    m = [x for x in models if x.get("name") == MODEL_NAME and x.get("deprecation_status") != "deprecated"]
    if not m:
        raise SystemExit(f"No encontré el modelo {MODEL_NAME}. Disponibles: " + ", ".join(x['name'] for x in models if 'haiku' in x['name']))
    return m[0]["id"]


def target_number(pedido=None):
    """Número donde atiende el bot: --numero; si no, el ya desplegado; si no, el sandbox.
    Pasar al número real es explícito: el bot empieza a responder a clientes."""
    nums = all_pages("/whatsapp/phone_numbers")
    ids = {n["phone_number_id"]: n for n in nums}
    if pedido:
        if pedido not in ids:
            raise SystemExit(f"El número {pedido} no está conectado en este proyecto de Kapso. Conectados: {sorted(ids)}")
        return ids[pedido]
    if build.numero_desplegado() in ids:
        return ids[build.numero_desplegado()]
    sb = [n for n in nums if n.get("kind") == "sandbox"] or nums
    if not sb:
        raise SystemExit("El proyecto no tiene número de WhatsApp. Active el Sandbox en WhatsApp → Sandbox.")
    return sb[0]


def deploy_function(existing, slug, code, public=False):
    name, desc = build.FUNCIONES[slug]
    f = next((x for x in existing if x.get("slug") == pub(slug)), None)
    payload = {"function": {"name": name, "description": desc, "code": code, "public_endpoint": public}}
    if f:
        api("PATCH", f"/functions/{f['id']}", payload)
        fid = f["id"]
    else:
        payload["function"].update(slug=pub(slug), function_type="cloudflare_worker")
        _, d = api("POST", "/functions", payload)
        fid = d["data"]["id"]
    api("POST", f"/functions/{fid}/deploy")
    for _ in range(40):
        time.sleep(3)
        _, d = api("GET", f"/functions/{fid}")
        st = d["data"].get("status")
        if st == "deployed" and d["data"].get("last_deployed_at"):
            print(f"  ✓ {slug} desplegada ({fid})")
            return d["data"]
        if st == "error":
            raise SystemExit(f"Falló el despliegue de {slug}: {json.dumps(d['data'])[:600]}")
    raise SystemExit(f"Tiempo agotado desplegando {slug}")


TOOLS = {
    "catalog-search-products": ("buscar_productos",
        "Busca en el catálogo real de IntiQara (bolsos, manos libres, morrales, accesorios) con sinónimos: crossbody=bandolera=manos libres, mochila=morral, riñonera, colores, materiales, usos. Devuelve reference, precio (price, el de intiqara.com), medidas, colores. Úsala SIEMPRE antes de mencionar un producto o precio.",
        {"type": "object", "required": ["query"], "properties": {
            "query": {"type": "string", "description": "Lo que busca el cliente o una referencia exacta, ej. 'crossbody negro', 'morral viaje', 'TIKA'."},
            "limit": {"type": "integer", "description": "Máximo de resultados (por defecto 8, máximo 30)."}}}),
    "catalog-quote-order": ("cotizar_pedido",
        "Valida referencias, colores y cantidades contra el catálogo y calcula el total de productos (detal o mayor). Úsala SIEMPRE antes de decir un total. Si responde items_invalidos, no continúes con esos ítems.",
        {"type": "object", "required": ["tipo", "items"], "properties": {
            "tipo": {"type": "string", "enum": ["detal", "mayor"]},
            "items": {"type": "array", "items": {"type": "object", "required": ["ref", "cantidad"], "properties": {
                "ref": {"type": "string", "description": "reference exacta devuelta por buscar_productos"},
                "color": {"type": "string", "description": "Uno de los colores del producto"},
                "cantidad": {"type": "integer"}}}}}}),
    "catalog-create-order": ("crear_pedido",
        "Guarda al cliente y crea el pedido PENDIENTE solo después de que el cliente confirmó productos, colores, cantidades y sus datos (el teléfono de WhatsApp se toma solo). Devuelve número de pedido, total y medios de pago oficiales. Si responde 409 items_invalidos, el pedido NO se creó.",
        {"type": "object", "required": ["customer", "tipo", "items"], "properties": {
            "customer": {"type": "object", "required": ["name", "identification", "city", "address"], "properties": {
                "name": {"type": "string"}, "identification": {"type": "string", "description": "Cédula"}, "phone": {"type": "string", "description": "Teléfono alterno, opcional"},
                "city": {"type": "string"}, "address": {"type": "string"}}},
            "tipo": {"type": "string", "enum": ["detal", "mayor"]},
            "items": {"type": "array", "items": {"type": "object", "required": ["ref", "cantidad", "color"], "properties": {
                "ref": {"type": "string"}, "color": {"type": "string"}, "cantidad": {"type": "integer"}}}},
            "payment_method_hint": {"type": "string", "description": "Bancolombia, Nequi, Daviplata, Addi, Sistecredito o Tarjeta débito o crédito"},
            "notes": {"type": "string"}}}),
    "catalog-get-shipping-quote": ("cotizar_envio",
        "Consulta el costo y tiempo de envío a una ciudad. Si shipping_cost es null, el envío lo confirma un asesor: no inventes valores.",
        {"type": "object", "required": ["destination_city"], "properties": {
            "destination_city": {"type": "string"}, "items_count": {"type": "integer"}}}),
}

UI_SKILLS = [
    {"key": "logo_marca", "title": "Logo IntiQara", "component_type": "image", "enabled": True, "wait_for_reply": False,
     "instruction": "Solo en el primer mensaje de la conversación, ANTES del saludo, envía el logo de la marca con image_url exactamente https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/claude/quirky-shannon-wj39e0/intiqara-chatbot/assets/logo-intiqara-chat-v2.png y sin caption. Nunca cambies esa URL."},
    {"key": "botones", "title": "Botones de respuesta", "component_type": "interactive_reply_buttons", "enabled": True, "wait_for_reply": True,
     "instruction": "Úsalo para preguntas con 2 o 3 opciones cortas (máximo 20 caracteres cada una). Para el menú inicial usa exactamente: '👜 Bolsos' (id bolsos), '🎒 Morrales' (id morrales), '👛 Accesorios' (id accesorios). Para detal o por mayor y para confirmar pedido (Sí, continuar / Cambiar algo) usa ids estables en minúsculas."},
    {"key": "foto_producto", "title": "Foto del producto", "component_type": "image", "enabled": True, "wait_for_reply": False,
     "instruction": "Cuando el cliente pida ver un producto o le cotices uno, envía su foto. Si nombró un color, envía SOLO la URL exacta de fotos_por_color[ese color] y nunca image_url; si ese color no tiene foto, no envíes foto. Sin color elegido usa image_url. Las URL salen de buscar_productos; nunca escribas una tú. Caption: nombre y precio detal en COP, por ejemplo 'TIKA — $138.000'. Si no hay URL, no envíes foto."},
    {"key": "lista", "title": "Lista de opciones", "component_type": "interactive_list", "enabled": True, "wait_for_reply": True,
     "instruction": "Úsalo para ofrecer de 4 a 10 opciones: productos devueltos por buscar_productos (id = reference, título = referencia + color si aplica, descripción = precio en COP y medidas, máximo 72 caracteres), colores de un producto o medios de pago (Bancolombia, Nequi, Daviplata). No inventes productos ni precios."},
]


# Herramientas extra sobre una función ya desplegada (el plan gratuito permite 5 funciones).
EXTRA_TOOLS = {
    "avisar_asesor": ("catalog-create-order",
        "Envía por WhatsApp al asesor el teléfono del cliente y un resumen. Úsala en TODO traspaso de un cliente (ayuda, asesor, por mayor, pagos, comprobante, reclamos, personalización), antes de handoff_to_human. Responde en_horario: si es false, no hagas handoff, envía mensaje_cliente y sigue atendiendo. No la uses para temas ajenos a ventas. No crea pedido.",
        {"type": "object", "required": ["accion", "resumen"], "properties": {
            "accion": {"type": "string", "enum": ["avisar_asesor"]},
            "resumen": {"type": "string", "description": "Resumen en una línea: qué pide el cliente, producto, referencia, color, cantidad, ciudad, total y medio de pago si existen. No incluyas el teléfono: el aviso ya lo lleva."}}}),
}


def workflow_definition(model_id, fn_ids, prompt):
    tools = [{"name": TOOLS[s][0], "description": TOOLS[s][1], "function_id": fn_ids[s],
              "function_name": build.FUNCIONES[s][0], "input_schema": TOOLS[s][2]} for s in TOOLS]
    for nombre, (slug, desc, schema) in EXTRA_TOOLS.items():
        tools.append({"name": nombre, "description": desc, "function_id": fn_ids[slug],
                      "function_name": build.FUNCIONES[slug][0], "input_schema": schema})
    agent = {"id": "ai-agent", "type": "flow-node", "position": {"x": 420, "y": 180}, "data": {
        "node_type": "agent", "display_name": "IntiQara", "config": {
            "system_prompt": prompt, "provider_model_id": model_id, "provider_model_name": MODEL_NAME,
            "temperature": "0.4", "max_iterations": 60, "max_tokens": 4096, "prompt_cache_ttl": "5m",
            "observer_prompt_mode": "analysis_only", "message_delivery_mode": "tool_only",
            "enabled_default_tools": ["send_notification_to_user", "get_whatsapp_context", "get_current_datetime",
                                      "save_variable", "get_variable", "ask_about_file", "complete_task",
                                      "handoff_to_human", "enter_waiting"],
            "default_tool_configs": {}, "sandbox_enabled": False,
            "flow_agent_function_tools": tools, "ui_skills": UI_SKILLS,
            "flow_agent_webhooks": [], "flow_agent_knowledge_bases": [], "flow_agent_app_integration_tools": [],
            "flow_agent_mcp_servers": [], "flow_agent_resources": []}}}
    start = {"id": "start", "type": "flow-node", "position": {"x": 100, "y": 180},
             "data": {"node_type": "start", "config": {}, "display_name": "Start"}}
    return {"nodes": [start, agent], "edges": [{"source": "start", "target": "ai-agent", "label": "next", "type": "default"}]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--allow-foreign-project", action="store_true")
    ap.add_argument("--numero", help="phone_number_id donde debe atender el bot (salir en vivo)")
    a = ap.parse_args()

    fns, wfs = guard(a.allow_foreign_project)
    model_id = resolve_model()
    numero = target_number(a.numero)
    pnid = numero["phone_number_id"]
    codes = build.build(pnid)
    print(f"Modelo {MODEL_NAME}: {model_id} · Número: {numero.get('display_phone_number')} ({numero.get('kind')}, {pnid})")
    if a.check:
        print("CHECK OK (no se modificó nada)")
        return

    vigentes = {pub(s) for s in build.FUNCIONES}
    for f in list(fns):
        if f.get("slug", "").startswith("intiqara-") and f["slug"] not in vigentes:
            api("DELETE", f"/functions/{f['id']}")
            fns.remove(f)
            print(f"  - function obsoleta eliminada: {f['slug']}")
    fn_ids = {}
    for slug in TOOLS:
        fn_ids[slug] = deploy_function(fns, slug, codes[slug])["id"]

    prompt = (K / "workflows" / WF_SLUG / "system_prompt.md").read_text(encoding="utf-8")
    definition = workflow_definition(model_id, fn_ids, prompt)
    (K / "workflows" / WF_SLUG / "definition.deployed.json").write_text(json.dumps(definition, ensure_ascii=False, indent=1), encoding="utf-8")
    wf = next((w for w in wfs if w.get("slug") == WF_SLUG), None)
    if wf:
        _, d = api("GET", f"/workflows/{wf['id']}")
        api("PATCH", f"/workflows/{wf['id']}", {"workflow": {"definition": definition, "lock_version": d["data"]["lock_version"]}})
        wf_id = wf["id"]
    else:
        _, d = api("POST", "/workflows", {"workflow": {"name": WF_NAME, "slug": WF_SLUG, "definition": definition}})
        wf_id = d["data"]["id"]
    print(f"  ✓ workflow {WF_SLUG} ({wf_id})")

    _, trg = api("GET", f"/workflows/{wf_id}/triggers")
    if not any(t.get("trigger_type") == "inbound_message" and (t.get("triggerable") or {}).get("phone_number_id") == pnid
               for t in trg.get("data", [])):
        api("POST", f"/workflows/{wf_id}/triggers", {"trigger": {"trigger_type": "inbound_message", "phone_number_id": pnid, "active": True}})
    print("  ✓ trigger WhatsApp")
    _, d = api("GET", f"/workflows/{wf_id}")
    if d["data"]["status"] != "active":
        api("PATCH", f"/workflows/{wf_id}", {"workflow": {"status": "active", "lock_version": d["data"]["lock_version"]}})
    print("  ✓ workflow activo")

    code = codes["cerrar-inactivas"].replace("__WORKFLOW_ID__", wf_id)
    cf = deploy_function(fns, "cerrar-inactivas", code, public=True)
    url = cf.get("endpoint_url") or f"{BASE}/functions/{cf['id']}/invoke"
    _, hooks = api("GET", f"/whatsapp/phone_numbers/{pnid}/webhooks")
    if not any(h.get("url") == url for h in hooks.get("data", [])):
        secret = secrets.token_hex(24)
        api("POST", f"/whatsapp/phone_numbers/{pnid}/webhooks", {"whatsapp_webhook": {
            "url": url, "events": ["whatsapp.conversation.inactive", "whatsapp.message.sent"], "inactivity_minutes": INACTIVITY_MIN,
            "secret_key": secret, "active": True}})
        api("DELETE", f"/functions/{cf['id']}/secrets/WEBHOOK_SECRET", ok=(200, 202, 204, 404))  # reemplaza el anterior
        api("POST", f"/functions/{cf['id']}/secrets", {"secret": {"name": "WEBHOOK_SECRET", "value": secret}})
        print(f"  ✓ webhook de inactividad ({INACTIVITY_MIN} min) + secreto WEBHOOK_SECRET")
    real_key = os.environ.get("KAPSO_API_KEY_FOR_SECRET")
    if real_key:
        api("POST", f"/functions/{cf['id']}/secrets", {"secret": {"name": "KAPSO_API_KEY", "value": real_key}}, ok=(200, 201, 422))
        print("  ✓ secreto KAPSO_API_KEY")
    else:
        print("  ! FALTA: cargar el secreto KAPSO_API_KEY en Functions → 'IntiQara · Cerrar conversaciones inactivas' → Secrets")
    json.dump({"workflow_id": wf_id, "functions": fn_ids | {"cerrar-inactivas": cf["id"]}, "phone_number_id": pnid},
              open(K / "deploy.state.json", "w"), indent=2)
    print("DESPLIEGUE COMPLETO")


if __name__ == "__main__":
    main()
