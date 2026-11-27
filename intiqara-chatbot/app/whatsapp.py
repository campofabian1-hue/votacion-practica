"""Envío de mensajes. Kapso expone la API de Meta con otro host y la cabecera X-API-Key."""
import httpx
from . import config

META_GRAPH = "https://graph.facebook.com/v21.0"


def _destino():
    if config.WA_PROVIDER == "kapso":
        return (f"{config.KAPSO_API_BASE}/{config.KAPSO_PHONE_NUMBER_ID}/messages",
                {"X-API-Key": config.KAPSO_API_KEY}, bool(config.KAPSO_API_KEY and config.KAPSO_PHONE_NUMBER_ID))
    return (f"{META_GRAPH}/{config.WA_PHONE_NUMBER_ID}/messages",
            {"Authorization": f"Bearer {config.WA_ACCESS_TOKEN}"}, bool(config.WA_ACCESS_TOKEN and config.WA_PHONE_NUMBER_ID))


async def enviar_texto(a: str, texto: str):
    url, headers, configurado = _destino()
    if not configurado:
        print(f"[WA simulado] -> {a}: {texto}")
        return
    async with httpx.AsyncClient(timeout=15) as c:
        r = await c.post(url, headers=headers, json={
            "messaging_product": "whatsapp", "to": a, "type": "text", "text": {"body": texto[:4000]}})
        r.raise_for_status()
