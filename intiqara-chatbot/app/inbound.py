"""Extrae mensajes de texto entrantes del webhook.

Formato Meta (entry/changes/value/messages): verificado en la documentación de Meta.
Formato Kapso: NO verificado (docs.kapso.ai no fue accesible). Se aceptan formas plausibles;
ajustar `_kapso` cuando se tenga un payload real del sandbox (dashboard → Webhooks → Send Test).
"""


def _meta(data: dict):
    for entry in data.get("entry", []):
        for ch in entry.get("changes", []):
            for m in ch.get("value", {}).get("messages", []):
                if m.get("type") == "text":
                    yield m.get("from", ""), m["text"]["body"], m.get("id", "")
                else:
                    yield m.get("from", ""), None, m.get("id", "")


def _kapso(data: dict):
    # Posibles formas: {"message": {...}} o {"data": {"message": {...}}}; también listas "messages".
    cand = []
    for root in (data, data.get("data", {}) if isinstance(data.get("data"), dict) else {}):
        if isinstance(root.get("message"), dict):
            cand.append((root["message"], root))
        for m in root.get("messages", []) if isinstance(root.get("messages"), list) else []:
            cand.append((m, root))
    for m, root in cand:
        if m.get("direction") == "outbound":
            continue
        frm = m.get("from") or m.get("phone_number") or root.get("phone_number") or \
            (root.get("conversation") or {}).get("phone_number", "")
        txt = m.get("body") or (m.get("text") or {}).get("body") if isinstance(m.get("text"), dict) else m.get("body") or m.get("text")
        tipo = m.get("type", "text")
        yield frm, (txt if tipo == "text" and txt else None), m.get("id", "")


def extraer_mensajes(data: dict):
    """Devuelve lista de (telefono, texto|None, id). texto None = mensaje no textual."""
    out = list(_meta(data))
    if not out:
        out = list(_kapso(data))
    return [(f, t, i) for f, t, i in out if f]
