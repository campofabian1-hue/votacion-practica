import json
import anthropic
from . import config
from .prompt import SYSTEM
from .tools import TOOLS, ejecutar

_client = None
MAX_TURNS = 20       # mensajes de historial que se conservan
MAX_TOOL_LOOPS = 6   # llamadas encadenadas a herramientas por mensaje
sesiones: dict[str, dict] = {}  # en memoria; para producción usar Redis/DB


def _cliente():
    global _client
    if _client is None:
        _client = anthropic.Anthropic()
    return _client


def responder(telefono: str, texto: str, cliente=None) -> tuple[str, dict]:
    """Devuelve (respuesta, ctx). ctx['handoff'] != '' => avisar al asesor."""
    s = sesiones.setdefault(telefono, {"msgs": [], "ctx": {"telefono_whatsapp": telefono}})
    s["msgs"].append({"role": "user", "content": texto})
    s["msgs"] = s["msgs"][-MAX_TURNS:]
    while s["msgs"] and s["msgs"][0]["role"] != "user":  # el historial debe empezar con 'user'
        s["msgs"].pop(0)
    c = cliente or _cliente()
    for _ in range(MAX_TOOL_LOOPS):
        r = c.messages.create(model=config.MODEL, max_tokens=800, system=SYSTEM,
                              tools=TOOLS, messages=s["msgs"])
        s["msgs"].append({"role": "assistant", "content": [b.model_dump() for b in r.content]})
        if r.stop_reason != "tool_use":
            return "".join(b.text for b in r.content if b.type == "text").strip(), s["ctx"]
        resultados = [{"type": "tool_result", "tool_use_id": b.id,
                       "content": json.dumps(ejecutar(b.name, b.input, s["ctx"]), ensure_ascii=False)}
                      for b in r.content if b.type == "tool_use"]
        s["msgs"].append({"role": "user", "content": resultados})
    return "Déjame pasarte con un asesor para ayudarte mejor.", s["ctx"]
