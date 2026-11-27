import hashlib, hmac, logging
from fastapi import FastAPI, Request, Response, HTTPException, BackgroundTasks
from . import config, agent, whatsapp, inbound, store

app = FastAPI(title="Chatbot IntiQara")
log = logging.getLogger("intiqara")
NO_TEXTO = "Por ahora solo puedo leer mensajes de texto. ¿Qué bolso o morral buscas?"


@app.get("/health")
def health():
    return {"ok": True, "proveedor": config.WA_PROVIDER}


@app.get("/webhook")
def verificar(request: Request):
    """Verificación estilo Meta (hub.challenge). Kapso no la necesita."""
    q = request.query_params
    if config.WA_VERIFY_TOKEN and q.get("hub.mode") == "subscribe" and q.get("hub.verify_token") == config.WA_VERIFY_TOKEN:
        return Response(q.get("hub.challenge", ""), media_type="text/plain")
    raise HTTPException(403, "Token inválido")


def firma_valida(cuerpo: bytes, cabecera: str) -> bool:
    """HMAC-SHA256 hex del cuerpo crudo con el secreto. POR CONFIRMAR contra la doc de Kapso
    (X-Webhook-Signature); por eso es opt-in con KAPSO_VERIFY_SIGNATURE=true."""
    esperado = hmac.new(config.KAPSO_WEBHOOK_SECRET.encode(), cuerpo, hashlib.sha256).hexdigest()
    return hmac.compare_digest(esperado, (cabecera or "").removeprefix("sha256="))


async def procesar(telefono: str, texto: str):
    try:
        respuesta, ctx = agent.responder(telefono, texto)
        await whatsapp.enviar_texto(telefono, respuesta)
        avisos = []
        if ctx.get("handoff"):
            avisos.append(f"Cliente {telefono} requiere asesor: {ctx['handoff']}")
            ctx["handoff"] = ""
        if ctx.pop("pedido_registrado", False):
            avisos.append(f"Nuevo pedido de {telefono}. Revisar la hoja de pedidos.")
        if avisos:
            s = store.cargar(telefono); s["ctx"].update(handoff="", pedido_registrado=False); store.guardar(telefono, s)
            if config.ADVISOR_PHONE:
                for a in avisos:
                    await whatsapp.enviar_texto(config.ADVISOR_PHONE, a)
    except Exception:
        log.exception("error procesando mensaje")
        await whatsapp.enviar_texto(telefono, "Tuve un inconveniente. Un asesor te contactará pronto.")


@app.post("/webhook")
async def recibir(request: Request, bg: BackgroundTasks):
    cuerpo = await request.body()
    if config.KAPSO_VERIFY_SIGNATURE and not firma_valida(cuerpo, request.headers.get("X-Webhook-Signature", "")):
        raise HTTPException(401, "Firma inválida")
    try:
        data = await request.json()
    except Exception:
        raise HTTPException(400, "JSON inválido")
    for telefono, texto, msg_id in inbound.extraer_mensajes(data):
        if telefono == config.ADVISOR_PHONE and config.ADVISOR_PHONE:
            continue  # no responder al propio asesor
        if store.ya_visto(msg_id):
            continue
        bg.add_task(procesar, telefono, texto) if texto else bg.add_task(whatsapp.enviar_texto, telefono, NO_TEXTO)
    return {"status": "ok"}
