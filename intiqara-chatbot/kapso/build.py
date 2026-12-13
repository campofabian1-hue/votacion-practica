"""Construye kapso/functions/<slug>/index.js desde kapso/src/*.js.
- Inyecta el catálogo (data/catalogo.json) y el código común (_common.js).
Uso: python kapso/build.py"""
import json, pathlib
K = pathlib.Path(__file__).resolve().parent
ROOT = K.parent
cat = json.loads((ROOT / "data" / "catalogo.json").read_text(encoding="utf-8"))["productos"]
# Inventario de intiqara.com (tools/sync_inventario.py): solo disponible/agotado, sin cantidades.
_inv_path = ROOT / "data" / "inventario_web.json"
INV = json.loads(_inv_path.read_text(encoding="utf-8")) if _inv_path.exists() else {"productos": {}, "colores": {}}
compact = []
for p in cat:
    row = {k: p[k] for k in ("ref", "categoria", "linea", "precio_detal", "precio_mayor", "medidas_cm", "colores",
                             "notas", "slogan", "material", "colores_pendientes", "foto", "fotos_color")}
    en_sitio = INV["productos"].get(p["ref"], {}).get("en_sitio", True)
    row["agotado"] = not en_sitio
    row["colores_agotados"] = [c for c, e in INV["colores"].get(p["ref"], {}).items() if e == "agotado"]
    compact.append(row)
CAT = json.dumps(compact, ensure_ascii=False, indent=1)
common = (K / "src" / "_common.js").read_text(encoding="utf-8")

FUNCIONES = {  # slug -> (nombre visible, descripción)
    "catalog-search-products": ("IntiQara · Buscar productos", "Busca en el catálogo IntiQara con sinónimos y scoring."),
    "catalog-quote-order": ("IntiQara · Cotizar pedido", "Valida referencias/colores y calcula total detal o mayor."),
    "catalog-create-order": ("IntiQara · Crear pedido", "Guarda al cliente (cédula primero, luego teléfono), crea el pedido pendiente y devuelve los medios de pago."),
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
