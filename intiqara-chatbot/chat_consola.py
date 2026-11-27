"""Prueba el bot en la terminal, sin WhatsApp. Requiere ANTHROPIC_API_KEY."""
from app import agent

tel = "573000000000"
print("IntiQara bot (Ctrl+C para salir)")
while True:
    t = input("tú> ").strip()
    if t:
        resp, ctx = agent.responder(tel, t)
        print("bot>", resp)
        if ctx.get("handoff"):
            print(f"[derivado a asesor: {ctx['handoff']}]")
            ctx["handoff"] = ""
