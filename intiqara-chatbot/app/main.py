import logging
from fastapi import FastAPI, Request, Response, HTTPException, BackgroundTasks
from . import config, agent, whatsapp

app = FastAPI(title="Chatbot IntiQara")
log = logging.getLogger("intiqara")


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/webhook")
def verificar(request: Request):
    q = request.query_params
    if q.get("hub.mode") == "subscribe" and q.get("hub.verify_token") == config.WA_VERIFY_TOKEN and config.WA_VERIFY_TOKEN:
        return Response(q.get("hub.challenge", ""), media_type="text/plain")
    raise HTTPException(403, "Token inválido")


async def procesar(telefono: str, texto: str):
    try:
        respuesta, ctx = agent.responder(telefono, texto)
        await whatsapp.enviar_texto(telefono, respuesta)
        if ctx.get("handoff") and config.ADVISOR_PHONE:
            await whatsapp.enviar_texto(config.ADVISOR_PHONE, f"Cliente {telefono} requiere asesor: {ctx['handoff']}")
            ctx["handoff"] = ""
        if ctx.pop("pedido_registrado", False) and config.ADVISOR_PHONE:
            await whatsapp.enviar_texto(config.ADVISOR_PHONE, f"Nuevo pedido de {telefono}. Revisar la hoja de pedidos.")
    except Exception:
        log.exception("error procesando mensaje")
        await whatsapp.enviar_texto(telefono, "Tuve un inconveniente. Un asesor te contactará pronto.")


@app.post("/webhook")
async def recibir(request: Request, bg: BackgroundTasks):
    # TODO producción: validar la firma X-Hub-Signature-256 con el app secret de Meta.
    data = await request.json()
    for entry in data.get("entry", []):
        for change in entry.get("changes", []):
            for m in change.get("value", {}).get("messages", []):
                if m.get("type") == "text":
                    bg.add_task(procesar, m["from"], m["text"]["body"])
                else:
                    bg.add_task(whatsapp.enviar_texto, m["from"], "Por ahora solo puedo leer mensajes de texto. ¿Qué bolso o morral buscas?")
    return {"status": "ok"}
