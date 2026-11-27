"""Cálculo de totales. Los precios NUNCA los decide el modelo de lenguaje."""
from . import config
from .catalog import Catalog


class PricingError(Exception):
    pass


def calcular_total(catalog: Catalog, items: list[dict], tipo: str) -> dict:
    """items: [{"ref": "TIKA", "cantidad": 2, "color": "camel"}]; tipo: 'detal' | 'mayor'."""
    if tipo not in ("detal", "mayor"):
        raise PricingError("tipo debe ser 'detal' o 'mayor'")
    if not items:
        raise PricingError("No hay productos en el pedido")
    lineas, total, unidades = [], 0, 0
    for it in items:
        p = catalog.get(it["ref"])
        if not p:
            raise PricingError(f"Referencia no encontrada: {it['ref']}")
        qty = int(it.get("cantidad", 0))
        if qty < 1:
            raise PricingError(f"Cantidad inválida para {p['ref']}")
        if tipo == "mayor":
            if p["precio_mayor"] is None:
                raise PricingError(f"{p['ref']} no tiene precio al por mayor en el catálogo; lo define un asesor")
            unit = p["precio_mayor"]
        else:
            unit = p["precio_detal"]
        sub = unit * qty
        total += sub
        unidades += qty
        lineas.append({"ref": p["ref"], "color": it.get("color", ""), "cantidad": qty,
                       "precio_unitario": unit, "subtotal": sub})
    aviso = None
    if tipo == "mayor":
        if config.MIN_MAYORISTA is None:
            aviso = "El mínimo para precio mayorista no está definido: un asesor debe confirmarlo."
        elif unidades < config.MIN_MAYORISTA:
            raise PricingError(f"El precio mayorista requiere mínimo {config.MIN_MAYORISTA} unidades (hay {unidades})")
    return {"tipo": tipo, "lineas": lineas, "unidades": unidades, "total_productos": total,
            "envio": "por confirmar", "aviso": aviso}


def cop(n: int) -> str:
    return "$" + f"{n:,}".replace(",", ".")
