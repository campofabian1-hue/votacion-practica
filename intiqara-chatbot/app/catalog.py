import json, unicodedata
from pathlib import Path

_PATH = Path(__file__).resolve().parent.parent / "data" / "catalogo.json"


def _norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn")


class Catalog:
    def __init__(self, path: Path = _PATH):
        data = json.loads(Path(path).read_text(encoding="utf-8"))
        self.productos = data["productos"]
        self._by_ref = {_norm(p["ref"]): p for p in self.productos}

    def get(self, ref: str):
        return self._by_ref.get(_norm(ref.strip()))

    def buscar(self, texto: str = "", categoria: str = "", linea: str = "",
               max_precio: int | None = None, limite: int = 8):
        """Búsqueda simple por texto libre, categoría, línea y precio máximo (detal)."""
        t, c, l = _norm(texto), _norm(categoria), _norm(linea)
        out = []
        for p in self.productos:
            hay = _norm(" ".join([p["ref"], p["categoria"], p["notas"], p["slogan"], " ".join(p["colores"])]))
            if t and not all(w in hay for w in t.split()):
                continue
            if c and c not in _norm(p["categoria"]):
                continue
            if l and l != _norm(p["linea"]):
                continue
            if max_precio is not None and p["precio_detal"] > max_precio:
                continue
            out.append(p)
        return out[:limite]
