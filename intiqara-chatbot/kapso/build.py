"""Construye kapso/functions/<slug>/index.js desde kapso/src/*.js.
- Inyecta el catálogo (data/catalogo.json) y el código común (_common.js).
Uso: python kapso/build.py"""
import json, pathlib
K = pathlib.Path(__file__).resolve().parent
ROOT = K.parent
cat = json.loads((ROOT / "data" / "catalogo.json").read_text(encoding="utf-8"))["productos"]
# Tienda intiqara.com (tools/sync_inventario.py): colores y disponibilidad. Sin cantidades.
_inv_path = ROOT / "data" / "inventario_web.json"
INV = json.loads(_inv_path.read_text(encoding="utf-8")) if _inv_path.exists() else {"productos": {}, "solo_en_tienda": []}
compact = []
for p in cat:
    row = {k: p[k] for k in ("ref", "categoria", "linea", "precio_detal", "precio_mayor", "medidas_cm", "colores",
                             "notas", "slogan", "material", "colores_pendientes", "foto", "fotos_color")}
    sitio = INV["productos"].get(p["ref"])
    row["sitio"] = {"colores": sitio["colores"]} if sitio else None
    # Fotos por color: solo las de la variación en la tienda (sin mezclar fotos de otro color).
    if sitio:
        row["fotos_color"] = {c["color"]: c["foto"] for c in sitio["colores"] if c.get("foto")}
    # Precio detal: siempre el de intiqara.com cuando el producto está en la tienda.
    if sitio and sitio.get("precio"):
        row["precio_detal"] = sitio["precio"]
    row["descripcion_tienda"] = sitio.get("descripcion", "") if sitio else ""
    row["agotado"] = not (sitio and any(c["disponible"] for c in sitio["colores"]))
    compact.append(row)
# Productos que se venden en la tienda pero no estaban en el catálogo del bot (se agregan desde la tienda).
for ref in INV.get("solo_en_tienda", []):
    s = INV["productos"][ref]
    compact.append({"ref": ref, "categoria": s.get("categoria") or "producto", "linea": "", "precio_detal": s.get("precio") or 0,
                    "precio_mayor": None, "medidas_cm": None, "colores": [], "notas": "", "slogan": "", "material": "",
                    "colores_pendientes": False, "foto": s.get("foto"),
                    "fotos_color": {c["color"]: c["foto"] for c in s["colores"] if c.get("foto")},
                    "sitio": {"colores": s["colores"]}, "descripcion_tienda": s.get("descripcion", ""),
                    "agotado": not any(c["disponible"] for c in s["colores"])})
# Referencias con compartimento para computador portátil (data/portatil.json, confirmadas por IntiQara).
PORTATIL = set(json.loads((ROOT / "data" / "portatil.json").read_text(encoding="utf-8"))["refs"])
for row in compact:
    row["para_portatil"] = row["ref"] in PORTATIL
CAT = json.dumps(compact, ensure_ascii=False, indent=1)
common = (K / "src" / "_common.js").read_text(encoding="utf-8")

FUNCIONES = {  # slug -> (nombre visible, descripción)
    "catalog-search-products": ("IntiQara · Buscar productos", "Busca en el catálogo IntiQara con sinónimos y scoring."),
    "catalog-quote-order": ("IntiQara · Cotizar pedido", "Valida referencias/colores y calcula total detal o mayor."),
    "catalog-create-order": ("IntiQara · Crear pedido", "Guarda al cliente (cédula primero, luego teléfono), crea el pedido pendiente y devuelve los medios de pago."),
    "catalog-get-shipping-quote": ("IntiQara · Cotizar envío", "Tarifa de envío por ciudad (tabla embebida)."),
    "cerrar-inactivas": ("IntiQara · Cerrar conversaciones inactivas", "Cierra conversaciones a los 8 minutos de inactividad."),
}

SANDBOX_PHONE_NUMBER_ID = "597907523413541"


def numero_desplegado():
    estado = K / "deploy.state.json"
    if estado.exists():
        return json.loads(estado.read_text(encoding="utf-8")).get("phone_number_id") or SANDBOX_PHONE_NUMBER_ID
    return SANDBOX_PHONE_NUMBER_ID


def build(phone_number_id=None):
    out = {}
    for slug in FUNCIONES:
        code = (K / "src" / f"{slug}.js").read_text(encoding="utf-8")
        code = code.replace("//__COMMON__", common)
        code = code.replace("__WA_PHONE_NUMBER_ID__", phone_number_id or numero_desplegado())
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
