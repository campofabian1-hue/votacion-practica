import os

MODEL = os.getenv("CLAUDE_MODEL", "claude-sonnet-5-5")
# Cantidad mínima para precio mayorista. Vacío = no definido (el bot deriva a asesor).
_min = os.getenv("MIN_MAYORISTA", "").strip()
MIN_MAYORISTA = int(_min) if _min.isdigit() else None

WA_VERIFY_TOKEN = os.getenv("WA_VERIFY_TOKEN", "")
WA_ACCESS_TOKEN = os.getenv("WA_ACCESS_TOKEN", "")
WA_PHONE_NUMBER_ID = os.getenv("WA_PHONE_NUMBER_ID", "")
ADVISOR_PHONE = os.getenv("ADVISOR_PHONE", "")  # número del asesor, formato 57XXXXXXXXXX

GOOGLE_SHEET_ID = os.getenv("GOOGLE_SHEET_ID", "")
GOOGLE_CREDENTIALS_FILE = os.getenv("GOOGLE_CREDENTIALS_FILE", "")
ORDERS_FILE = os.getenv("ORDERS_FILE", "pedidos.jsonl")  # respaldo local

# Proveedor de WhatsApp: "kapso" (sandbox/producción vía Kapso) o "meta" (Cloud API directa)
WA_PROVIDER = os.getenv("WA_PROVIDER", "kapso")
KAPSO_API_KEY = os.getenv("KAPSO_API_KEY", "")
KAPSO_PHONE_NUMBER_ID = os.getenv("KAPSO_PHONE_NUMBER_ID", "")
KAPSO_API_BASE = os.getenv("KAPSO_API_BASE", "https://api.kapso.ai/meta/whatsapp/v24.0")
KAPSO_WEBHOOK_SECRET = os.getenv("KAPSO_WEBHOOK_SECRET", "")
KAPSO_VERIFY_SIGNATURE = os.getenv("KAPSO_VERIFY_SIGNATURE", "").lower() in ("1", "true", "yes")
DB_PATH = os.getenv("DB_PATH", "bot.sqlite3")
