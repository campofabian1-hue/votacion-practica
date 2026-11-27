import pytest
from app import config, pricing, tools
from app.catalog import Catalog

cat = Catalog()


def test_catalogo_completo():
    assert len(cat.productos) == 33
    assert cat.get("tika")["precio_detal"] == 138000
    assert cat.get("súa") and cat.get("SUA")  # ignora tildes


def test_total_detal():
    r = pricing.calcular_total(cat, [{"ref": "TIKA", "cantidad": 2}, {"ref": "NECESER", "cantidad": 1}], "detal")
    assert r["total_productos"] == 2 * 138000 + 120000


def test_total_mayor_con_aviso_si_no_hay_minimo(monkeypatch):
    monkeypatch.setattr(config, "MIN_MAYORISTA", None)
    r = pricing.calcular_total(cat, [{"ref": "TIKA", "cantidad": 3}], "mayor")
    assert r["total_productos"] == 3 * 115000 and r["aviso"]


def test_mayor_con_minimo(monkeypatch):
    monkeypatch.setattr(config, "MIN_MAYORISTA", 6)
    with pytest.raises(pricing.PricingError):
        pricing.calcular_total(cat, [{"ref": "TIKA", "cantidad": 3}], "mayor")
    assert pricing.calcular_total(cat, [{"ref": "TIKA", "cantidad": 6}], "mayor")["unidades"] == 6


@pytest.mark.parametrize("ref", ["YURAK", "MUNAY", "LOVER"])
def test_sin_precio_mayor(ref):
    with pytest.raises(pricing.PricingError):
        pricing.calcular_total(cat, [{"ref": ref, "cantidad": 1}], "mayor")


def test_busqueda():
    assert {p["ref"] for p in cat.buscar(linea="morrales", max_precio=190000)} >= {"QARA", "ISA", "LIA", "RUMI"}
    assert any(p["ref"] == "KIREL" for p in cat.buscar("lima"))


def test_registrar_pedido_local(tmp_path, monkeypatch):
    monkeypatch.setattr(config, "ORDERS_FILE", str(tmp_path / "p.jsonl"))
    monkeypatch.setattr(config, "GOOGLE_SHEET_ID", "")
    ctx = {"telefono_whatsapp": "573001112233"}
    r = tools.ejecutar("registrar_pedido", {"tipo": "detal", "items": [{"ref": "QORI", "cantidad": 1, "color": "negro"}],
                       "nombre": "Ana", "telefono": "3001112233", "ciudad": "Pasto", "direccion": "Calle 1"}, ctx)
    assert r["ok"] and ctx["pedido_registrado"]
    assert "QORI" in (tmp_path / "p.jsonl").read_text()


def test_error_de_herramienta_no_revienta():
    assert "error" in tools.ejecutar("calcular_total", {"tipo": "detal", "items": [{"ref": "XXX", "cantidad": 1}]}, {})
