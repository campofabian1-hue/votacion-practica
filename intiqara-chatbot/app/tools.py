"""Herramientas que el modelo puede llamar. Toda la lógica sensible vive aquí, en código."""
from . import orders, pricing
from .catalog import Catalog

catalog = Catalog()

TOOLS = [
    {"name": "buscar_catalogo",
     "description": "Busca referencias del catálogo IntiQara por texto libre (color, uso, nombre), categoría, línea ('bolsos' o 'morrales') o precio máximo al detal.",
     "input_schema": {"type": "object", "properties": {
         "texto": {"type": "string"}, "categoria": {"type": "string"},
         "linea": {"type": "string", "enum": ["bolsos", "morrales"]},
         "max_precio": {"type": "integer"}}}},
    {"name": "detalle_referencia",
     "description": "Devuelve la ficha completa de una referencia (precios, medidas, colores, notas).",
     "input_schema": {"type": "object", "properties": {"ref": {"type": "string"}}, "required": ["ref"]}},
    {"name": "calcular_total",
     "description": "Calcula el total de un pedido. Usar SIEMPRE antes de decir un total al cliente.",
     "input_schema": {"type": "object", "properties": {
         "tipo": {"type": "string", "enum": ["detal", "mayor"]},
         "items": {"type": "array", "items": {"type": "object", "properties": {
             "ref": {"type": "string"}, "cantidad": {"type": "integer"}, "color": {"type": "string"}},
             "required": ["ref", "cantidad"]}}}, "required": ["tipo", "items"]}},
    {"name": "registrar_pedido",
     "description": "Registra el pedido SOLO después de que el cliente confirmó el resumen completo.",
     "input_schema": {"type": "object", "properties": {
         "tipo": {"type": "string", "enum": ["detal", "mayor"]},
         "items": {"type": "array", "items": {"type": "object", "properties": {
             "ref": {"type": "string"}, "cantidad": {"type": "integer"}, "color": {"type": "string"}},
             "required": ["ref", "cantidad", "color"]}},
         "nombre": {"type": "string"}, "cedula": {"type": "string"}, "telefono": {"type": "string"},
         "ciudad": {"type": "string"}, "direccion": {"type": "string"},
         "medio_pago": {"type": "string"}, "notas": {"type": "string"}},
         "required": ["tipo", "items", "nombre", "telefono", "ciudad", "direccion"]}},
    {"name": "pasar_a_asesor",
     "description": "Deriva la conversación a un asesor humano (stock, envíos, pagos, mayorista sin mínimo, quejas, o si el cliente lo pide).",
     "input_schema": {"type": "object", "properties": {"motivo": {"type": "string"}}, "required": ["motivo"]}},
]


def _ficha(p):
    return {k: p[k] for k in ("ref", "categoria", "precio_detal", "precio_mayor", "medidas_cm",
                             "colores", "notas", "slogan", "material", "colores_pendientes")}


def ejecutar(nombre: str, args: dict, ctx: dict) -> dict:
    """ctx: estado de la conversación (telefono_whatsapp, handoff)."""
    try:
        if nombre == "buscar_catalogo":
            return {"resultados": [_ficha(p) for p in catalog.buscar(
                args.get("texto", ""), args.get("categoria", ""), args.get("linea", ""), args.get("max_precio"))]}
        if nombre == "detalle_referencia":
            p = catalog.get(args["ref"])
            return _ficha(p) if p else {"error": "Referencia no encontrada"}
        if nombre == "calcular_total":
            return pricing.calcular_total(catalog, args["items"], args["tipo"])
        if nombre == "registrar_pedido":
            calc = pricing.calcular_total(catalog, args["items"], args["tipo"])
            destino = orders.guardar_pedido({**args, **calc, "telefono_whatsapp": ctx.get("telefono_whatsapp", "")})
            ctx["pedido_registrado"] = True
            return {"ok": True, "guardado_en": destino, "total_productos": calc["total_productos"],
                    "mensaje": "Pedido registrado. Un asesor confirmará stock, envío y pago."}
        if nombre == "pasar_a_asesor":
            ctx["handoff"] = args.get("motivo", "")
            return {"ok": True, "mensaje": "Conversación derivada a un asesor."}
    except pricing.PricingError as e:
        return {"error": str(e)}
    return {"error": f"Herramienta desconocida: {nombre}"}
