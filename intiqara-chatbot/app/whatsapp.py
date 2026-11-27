import httpx
from . import config

GRAPH = "https://graph.facebook.com/v21.0"


async def enviar_texto(a: str, texto: str):
    if not (config.WA_ACCESS_TOKEN and config.WA_PHONE_NUMBER_ID):
        print(f"[WA simulado] -> {a}: {texto}")
        return
    async with httpx.AsyncClient(timeout=15) as c:
        r = await c.post(f"{GRAPH}/{config.WA_PHONE_NUMBER_ID}/messages",
                         headers={"Authorization": f"Bearer {config.WA_ACCESS_TOKEN}"},
                         json={"messaging_product": "whatsapp", "to": a, "type": "text",
                               "text": {"body": texto[:4000]}})
        r.raise_for_status()
