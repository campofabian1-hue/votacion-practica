"""Lee el inventario de intiqara.com y guarda SOLO disponible/agotado (sin cantidades).

Salida: data/inventario_web.json
  {"productos": {REF: {"en_sitio": bool}},
   "colores":   {REF: {"<color del catálogo>": "disponible" | "agotado"}}}

El bot nunca recibe cantidades. Un producto que no aparece en la tienda queda como no disponible.
Un color solo se marca si coincide exactamente con un color del catálogo; los demás se listan en el reporte.

Uso: python3 tools/sync_inventario.py
"""
import html
import json
import pathlib
import re
import unicodedata
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
TIENDA = "https://intiqara.com"
UA = {"User-Agent": "Mozilla/5.0 (IntiQara inventario)"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", "ignore")


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", " ", s).strip()


def productos_tienda():
    items, page = [], 1
    while True:
        data = json.loads(get(f"{TIENDA}/wp-json/wc/store/v1/products?per_page=100&page={page}"))
        if not data:
            break
        items += data
        page += 1
    return items


def variaciones(permalink):
    raw = get(permalink)
    m = re.search(r'data-product_variations="([^"]*)"', raw)
    if not m:
        return []
    rows = []
    for v in json.loads(html.unescape(m.group(1))):
        attrs = " ".join(str(x) for x in v.get("attributes", {}).values())
        rows.append({"color": attrs, "disponible": bool(v.get("is_in_stock"))})
    return rows


def main():
    catalogo = json.loads((ROOT / "data" / "catalogo.json").read_text(encoding="utf-8"))["productos"]
    por_nombre = {}
    for p in productos_tienda():
        nombre = p["name"]
        resto = nombre.split(" ", 1)[1] if " " in nombre else nombre
        por_nombre[norm(resto)] = p

    productos, colores, sin_mapa = {}, {}, []
    for c in catalogo:
        ref = c["ref"]
        p = por_nombre.get(norm(ref))
        productos[ref] = {"en_sitio": p is not None and bool(p.get("is_in_stock", True))}
        if p is None:
            continue
        mapa = {}
        for v in variaciones(p["permalink"]):
            estado = "disponible" if v["disponible"] else "agotado"
            # Solo coincidencia exacta con un color del catálogo.
            match = next((x for x in c.get("colores", []) if norm(x) == norm(v["color"])), None)
            if match:
                mapa[match] = estado
            else:
                sin_mapa.append(f"{ref}: sitio '{v['color']}' ({estado}) sin color igual en catálogo")
        if mapa:
            colores[ref] = mapa

    salida = {"productos": productos, "colores": colores}
    (ROOT / "data" / "inventario_web.json").write_text(
        json.dumps(salida, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    print("Productos en catálogo sin inventario en la tienda:",
          [r for r, v in productos.items() if not v["en_sitio"]])
    print("Colores agotados (catálogo):",
          [f"{r} {c}" for r, m in colores.items() for c, e in m.items() if e == "agotado"])
    print(f"Colores de la tienda sin coincidencia exacta: {len(sin_mapa)}")
    for linea in sin_mapa:
        print("  -", linea)


if __name__ == "__main__":
    main()
