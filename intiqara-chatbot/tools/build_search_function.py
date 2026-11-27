"""Genera kapso/functions/catalog-search-products/index.js embebiendo data/catalogo.json.
Kapso Functions son Workers autocontenidos: el catálogo va dentro del archivo."""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
cat = json.loads((root / "data" / "catalogo.json").read_text(encoding="utf-8"))
compact = [{"ref": p["ref"], "categoria": p["categoria"], "linea": p["linea"], "precio_detal": p["precio_detal"],
            "precio_mayor": p["precio_mayor"], "medidas_cm": p["medidas_cm"], "colores": p["colores"],
            "notas": p["notas"], "slogan": p["slogan"], "material": p["material"],
            "colores_pendientes": p["colores_pendientes"]} for p in cat["productos"]]
template = (root / "tools" / "search_function.template.js").read_text(encoding="utf-8")
out = template.replace("/*__CATALOG__*/[]", json.dumps(compact, ensure_ascii=False, indent=1))
dest = root / "kapso" / "functions" / "catalog-search-products" / "index.js"
dest.write_text(out, encoding="utf-8")
print("OK", len(compact), "productos ->", dest)
