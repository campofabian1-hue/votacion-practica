"""Construye kapso/functions/<slug>/index.js desde kapso/src/*.js.
- Inyecta el catálogo (data/catalogo.json) y el código común (_common.js).
Uso: python kapso/build.py"""
import json, pathlib
K = pathlib.Path(__file__).resolve().parent
ROOT = K.parent
cat = json.loads((ROOT / "data" / "catalogo.json").read_text(encoding="utf-8"))["productos"]
compact = [{k: p[k] for k in ("ref", "categoria", "linea", "precio_detal", "precio_mayor", "medidas_cm", "colores",
                              "notas", "slogan", "material", "colores_pendientes")} for p in cat]
CAT = json.dumps(compact, ensure_ascii=False, indent=1)
common = (K / "src" / "_common.js").read_text(encoding="utf-8")

FUNCIONES = {  # slug -> (nombre visible, descripción)
    "catalog-search-products": ("IntiQara · Buscar productos", "Busca en el catálogo IntiQara con sinónimos y scoring."),
    "catalog-quote-order": ("IntiQara · Cotizar pedido", "Valida referencias/colores y calcula total detal o mayor."),
    "catalog-upsert-customer": ("IntiQara · Guardar cliente", "Crea o actualiza el cliente (cédula primero, luego teléfono)."),
    "catalog-create-order": ("IntiQara · Crear pedido", "Crea el pedido pendiente y devuelve los medios de pago."),
    "catalog-get-shipping-quote": ("IntiQara · Cotizar envío", "Tarifa de envío por ciudad (tabla embebida)."),
    "cerrar-inactivas": ("IntiQara · Cerrar conversaciones inactivas", "Cierra conversaciones a los 8 minutos de inactividad."),
}

def build():
    out = {}
    for slug in FUNCIONES:
        code = (K / "src" / f"{slug}.js").read_text(encoding="utf-8")
        code = code.replace("//__COMMON__", common)
        code = code.replace("/*__CATALOG__*/[]", CAT)
        d = K / "functions" / slug
        d.mkdir(parents=True, exist_ok=True)
        (d / "index.js").write_text(code, encoding="utf-8")
        (d / "config.json").write_text(json.dumps({"slug": slug, "name": FUNCIONES[slug][0], "description": FUNCIONES[slug][1],
            "function_type": "cloudflare_worker", "public_endpoint": slug == "cerrar-inactivas"}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        out[slug] = code
    return out

if __name__ == "__main__":
    for s, c in build().items():
        print(f"{s}: {len(c)} bytes")
