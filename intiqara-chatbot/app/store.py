"""Persistencia en SQLite: sesiones de conversación y mensajes ya procesados (deduplicación)."""
import json, sqlite3, threading
from . import config

_lock = threading.Lock()


def _db():
    c = sqlite3.connect(config.DB_PATH)
    c.execute("CREATE TABLE IF NOT EXISTS sesiones(tel TEXT PRIMARY KEY, data TEXT)")
    c.execute("CREATE TABLE IF NOT EXISTS vistos(id TEXT PRIMARY KEY)")
    return c


def cargar(tel: str) -> dict:
    with _lock, _db() as c:
        r = c.execute("SELECT data FROM sesiones WHERE tel=?", (tel,)).fetchone()
    return json.loads(r[0]) if r else {"msgs": [], "ctx": {"telefono_whatsapp": tel}}


def guardar(tel: str, s: dict):
    with _lock, _db() as c:
        c.execute("INSERT OR REPLACE INTO sesiones VALUES(?,?)", (tel, json.dumps(s, ensure_ascii=False)))


def ya_visto(msg_id: str) -> bool:
    """True si el id ya se procesó (Meta/Kapso reintentan webhooks). Marca como visto."""
    if not msg_id:
        return False
    with _lock, _db() as c:
        try:
            c.execute("INSERT INTO vistos VALUES(?)", (msg_id,))
            return False
        except sqlite3.IntegrityError:
            return True
