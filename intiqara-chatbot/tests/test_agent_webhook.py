from types import SimpleNamespace as NS
from fastapi.testclient import TestClient
from app import agent, config
from app.main import app


class Block(NS):
    def model_dump(self):
        return dict(self.__dict__)


class FakeClient:
    """Primero pide calcular_total; luego responde con texto."""
    def __init__(self):
        self.n = 0
        self.messages = self

    def create(self, **kw):
        self.n += 1
        if self.n == 1:
            return NS(stop_reason="tool_use", content=[Block(type="tool_use", id="t1", name="calcular_total",
                      input={"tipo": "detal", "items": [{"ref": "TIKA", "cantidad": 2}]})])
        ult = kw["messages"][-1]["content"][0]["content"]
        assert "276000" in ult  # el modelo recibe el total calculado por código
        return NS(stop_reason="end_turn", content=[Block(type="text", text="Son $276.000 en productos.")])


def test_ciclo_con_herramienta():
    pass
    texto, ctx = agent.responder("573000000000", "2 TIKA", cliente=FakeClient())
    assert texto == "Son $276.000 en productos."


def test_webhook_verificacion(monkeypatch):
    monkeypatch.setattr(config, "WA_VERIFY_TOKEN", "abc")
    c = TestClient(app)
    r = c.get("/webhook", params={"hub.mode": "subscribe", "hub.verify_token": "abc", "hub.challenge": "123"})
    assert r.status_code == 200 and r.text == "123"
    assert c.get("/webhook", params={"hub.mode": "subscribe", "hub.verify_token": "mal", "hub.challenge": "1"}).status_code == 403


import hashlib, hmac, json
from app import config as cfg, inbound, store


def test_inbound_meta():
    d = {"entry": [{"changes": [{"value": {"messages": [{"from": "57300", "id": "w1", "type": "text", "text": {"body": "hola"}}]}}]}]}
    assert inbound.extraer_mensajes(d) == [("57300", "hola", "w1")]


def test_inbound_kapso_tolerante():
    d = {"event": "whatsapp.message.received", "data": {"message": {"id": "k1", "from": "57311", "type": "text", "text": {"body": "precio TIKA"}}}}
    assert inbound.extraer_mensajes(d)[0][:2] == ("57311", "precio TIKA")


def test_dedupe_y_sesion(tmp_path, monkeypatch):
    monkeypatch.setattr(cfg, "DB_PATH", str(tmp_path / "t.db"))
    assert store.ya_visto("m1") is False and store.ya_visto("m1") is True
    store.guardar("57", {"msgs": [{"role": "user", "content": "x"}], "ctx": {}})
    assert store.cargar("57")["msgs"][0]["content"] == "x"


def test_firma(monkeypatch):
    monkeypatch.setattr(cfg, "KAPSO_WEBHOOK_SECRET", "s3")
    monkeypatch.setattr(cfg, "KAPSO_VERIFY_SIGNATURE", True)
    body = json.dumps({"entry": []}).encode()
    c = TestClient(app)
    firma = hmac.new(b"s3", body, hashlib.sha256).hexdigest()
    assert c.post("/webhook", content=body, headers={"X-Webhook-Signature": firma}).status_code == 200
    assert c.post("/webhook", content=body, headers={"X-Webhook-Signature": "mal"}).status_code == 401
