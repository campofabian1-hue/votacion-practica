"""Sincroniza el catálogo del bot con intiqara.com (WooCommerce Store API, pública).

Fuente de verdad para productos, colores y disponibilidad: la tienda.
Salida: data/inventario_web.json
  {
    "generado": "<fecha ISO>",
    "productos": {
      "<REF>": {
        "product_id": int, "nombre_sitio": str, "categoria": str,
        "precio": int, "foto": str|null,
        "colores": [{"color": str, "variation_id": int, "disponible": bool}]
      }
    },
    "solo_en_tienda": [REF, ...],       # productos de la tienda que no estaban en el catálogo
    "sin_en_tienda": [REF, ...]         # productos del catálogo que no están en la tienda
  }

El bot valida en vivo (consulta la variación en la tienda) al cotizar y al crear el pedido.
Este archivo solo sirve para mostrar opciones; nunca se envían cantidades al cliente.

Uso: python3 tools/sync_inventario.py
"""
import datetime
import html
import json
import pathlib
import re
import unicodedata
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TIENDA = "https://intiqara.com"
UA = {"User-Agent": "Mozilla/5.0 (IntiQara inventario)"}
PREFIJOS = {"BOLSO", "MORRAL"}
# Nombre en la tienda -> referencia del catálogo del bot (la misma cosmetiquera, nombre distinto en la web)
ALIAS_TIENDA = {"COSMETIQUERA IKARI": "COSMETIQUERA"}


def get_json(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8", "ignore"))


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def ref_de(nombre):
    partes = nombre.split(" ", 1)
    if len(partes) == 2 and partes[0].upper() in PREFIJOS:
        return partes[1].strip().upper()
    return nombre.strip().upper()


def nombre_color(slug):
    return str(slug or "").replace("-", " ").strip().lower()


def productos_tienda():
    items, page = [], 1
    while True:
        data = get_json(f"{TIENDA}/wp-json/wc/store/v1/products?per_page=100&page={page}")
        if not data:
            break
        items += data
        page += 1
    return items


def descripcion_de(producto):
    """Texto de la ficha del producto en la tienda (sin HTML), para responder preguntas (medidas, portátil, etc.)."""
    texto = " ".join([producto.get("short_description") or "", producto.get("description") or ""])
    texto = html.unescape(re.sub(r"<[^>]+>", " ", texto))
    return re.sub(r"\s+", " ", texto).strip()[:1200]


def colores_de(producto):
    """Lee cada variación (color) con su disponibilidad actual en la tienda."""
    out = []
    for v in producto.get("variations", []) or []:
        vid = v.get("id")
        attrs = v.get("attributes", []) or []
        valor = attrs[0].get("value") if attrs else ""
        detalle = get_json(f"{TIENDA}/wp-json/wc/store/v1/products/{vid}")
        imgs = detalle.get("images") or []
        out.append({"color": nombre_color(valor), "variation_id": vid,
                    "disponible": bool(detalle.get("is_in_stock")),
                    "foto": imgs[0]["src"] if imgs else None})
    return out


def main():
    catalogo = json.loads((ROOT / "data" / "catalogo.json").read_text(encoding="utf-8"))["productos"]
    refs_catalogo = {c["ref"].upper(): c for c in catalogo}

    productos, solo_tienda = {}, []
    for p in productos_tienda():
        ref = ALIAS_TIENDA.get(ref_de(p["name"]), ref_de(p["name"]))
        colores = colores_de(p) if p.get("type") == "variable" else []
        imagenes = p.get("images") or []
        precio = p.get("prices", {}).get("price")
        productos[ref] = {
            "product_id": p["id"],
            "nombre_sitio": p["name"],
            "categoria": ", ".join(c["name"] for c in p.get("categories", [])[:1]),
            "precio": int(precio) if precio and str(precio).isdigit() else None,
            "foto": imagenes[0]["src"] if imagenes else None,
            "descripcion": descripcion_de(p),
            "colores": colores,
        }
        if ref not in refs_catalogo:
            solo_tienda.append(ref)

    sin_tienda = [r for r in refs_catalogo if r not in productos]
    salida = {
        "generado": datetime.datetime.now().isoformat(timespec="seconds"),
        "productos": productos,
        "solo_en_tienda": sorted(solo_tienda),
        "sin_en_tienda": sorted(sin_tienda),
    }
    (ROOT / "data" / "inventario_web.json").write_text(
        json.dumps(salida, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    disponibles = sum(1 for p in productos.values() for c in p["colores"] if c["disponible"])
    agotados = sum(1 for p in productos.values() for c in p["colores"] if not c["disponible"])
    print(f"Productos en tienda: {len(productos)}")
    print(f"Colores disponibles: {disponibles} · agotados: {agotados}")
    print("Solo en tienda (no estaban en el catálogo):", sorted(solo_tienda))
    print("En catálogo pero no en tienda:", sorted(sin_tienda))


if __name__ == "__main__":
    main()
