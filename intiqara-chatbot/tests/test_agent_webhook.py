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
    agent.sesiones.clear()
    texto, ctx = agent.responder("573000000000", "2 TIKA", cliente=FakeClient())
    assert texto == "Son $276.000 en productos."


def test_webhook_verificacion(monkeypatch):
    monkeypatch.setattr(config, "WA_VERIFY_TOKEN", "abc")
    c = TestClient(app)
    r = c.get("/webhook", params={"hub.mode": "subscribe", "hub.verify_token": "abc", "hub.challenge": "123"})
    assert r.status_code == 200 and r.text == "123"
    assert c.get("/webhook", params={"hub.mode": "subscribe", "hub.verify_token": "mal", "hub.challenge": "1"}).status_code == 403
