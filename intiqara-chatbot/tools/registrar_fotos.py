"""Registra fotos por color en data/fotos_color.json.
Uso: python3 tools/registrar_fotos.py <commit_con_las_imagenes> '<json: {"REF": {"color": "assets/fotos-color/archivo.jpg"}}>'
Fija todas las URLs al commit indicado (evita la caché de rama de GitHub)."""
import json, pathlib, re, sys
commit, mapping = sys.argv[1], json.loads(sys.argv[2])
base = f"https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/{commit}/intiqara-chatbot/"
p = pathlib.Path(__file__).resolve().parent.parent / "data" / "fotos_color.json"
fc = json.loads(p.read_text(encoding="utf-8"))
for ref, cols in mapping.items():
    fc.setdefault(ref, {})
    for color, rel in cols.items():
        fc[ref][color] = base + rel
for ref, cols in fc.items():
    for c, u in list(cols.items()):
        cols[c] = re.sub(r"/(?:claude/quirky-shannon-wj39e0|[0-9a-f]{40})/intiqara-chatbot/", f"/{commit}/intiqara-chatbot/", u)
p.write_text(json.dumps(fc, ensure_ascii=False, indent=1), encoding="utf-8")
print("registrado:", {k: list(v) for k, v in mapping.items()})
