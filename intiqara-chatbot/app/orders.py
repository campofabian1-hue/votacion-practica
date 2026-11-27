"""Registro de pedidos: Google Sheets si hay credenciales; si no, archivo local .jsonl."""
import json, datetime
from . import config

COLUMNAS = ["fecha", "telefono_whatsapp", "nombre", "cedula", "telefono", "ciudad", "direccion",
            "tipo", "productos", "total_productos", "medio_pago", "notas", "estado"]


def _fila(p: dict) -> list:
    prod = "; ".join(f"{l['cantidad']} x {l['ref']} {l['color']} @{l['precio_unitario']}" for l in p["lineas"])
    return [p["fecha"], p.get("telefono_whatsapp", ""), p["nombre"], p.get("cedula", ""), p["telefono"],
            p["ciudad"], p["direccion"], p["tipo"], prod, p["total_productos"],
            p.get("medio_pago", ""), p.get("notas", ""), "PENDIENTE_CONFIRMAR_STOCK_Y_PAGO"]


def guardar_pedido(pedido: dict) -> str:
    pedido = {**pedido, "fecha": datetime.datetime.now().isoformat(timespec="seconds")}
    if config.GOOGLE_SHEET_ID and config.GOOGLE_CREDENTIALS_FILE:
        import gspread  # import perezoso: solo si se usa Sheets
        gc = gspread.service_account(filename=config.GOOGLE_CREDENTIALS_FILE)
        ws = gc.open_by_key(config.GOOGLE_SHEET_ID).sheet1
        if not ws.get_all_values():
            ws.append_row(COLUMNAS)
        ws.append_row(_fila(pedido))
        return "sheets"
    with open(config.ORDERS_FILE, "a", encoding="utf-8") as f:
        f.write(json.dumps(pedido, ensure_ascii=False) + "\n")
    return "archivo"
