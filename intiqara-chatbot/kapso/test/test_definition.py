"""python3 kapso/test/test_definition.py — valida la definición del workflow sin desplegar.
Compara contra la estructura del agente de La Huerta (en producción) si está disponible."""
import json, pathlib, sys, re
K = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(K))
import deploy, build

ids = {s: f"00000000-0000-0000-0000-00000000000{i}" for i, s in enumerate(deploy.TOOLS)}
prompt = (K / "workflows" / deploy.WF_SLUG / "system_prompt.md").read_text(encoding="utf-8")
d = deploy.workflow_definition("model-id", ids, prompt)
json.dumps(d)  # serializable
agent = d["nodes"][1]["data"]["config"]
names = [t["name"] for t in agent["flow_agent_function_tools"]]
assert len(names) == len(set(names)) and all(re.fullmatch(r"[a-z_]{1,64}", n) for n in names), names
for t in agent["flow_agent_function_tools"]:
    assert t["input_schema"]["type"] == "object"
    assert t["name"] in prompt, f"el prompt no menciona {t['name']}"
assert "send_ui_logo_marca" in prompt and "👜 Bolsos" in prompt
for sk in agent["ui_skills"]:
    assert re.fullmatch(r"[a-z][a-z0-9_]{0,39}", sk["key"]) and len(sk["instruction"]) <= 4000
    assert f"send_ui_{sk['key']}" in prompt, f"el prompt no menciona send_ui_{sk['key']}"
for t in ["send_notification_to_user", "enter_waiting", "complete_task", "handoff_to_human"]:
    assert t in agent["enabled_default_tools"] and t in prompt
assert {e["source"] for e in d["edges"]} == {"start"} and d["edges"][0]["target"] == "ai-agent"
assert set(deploy.TOOLS) | {"cerrar-inactivas"} == set(build.FUNCIONES)
assert len(build.FUNCIONES) <= 5, "el plan gratuito de Kapso permite máximo 5 functions"
ref = pathlib.Path("/tmp/claude-0/-home-user-votacion-practica/819a70bb-8fb8-5fcc-8795-9e50a9461d7a/scratchpad/kdocs/lh_def.json")
if ref.exists():
    lh = [n for n in json.load(open(ref))["data"]["definition"]["nodes"] if n["data"]["node_type"] == "agent"][0]["data"]["config"]
    missing = set(lh) - set(agent) - {"reasoning_effort", "sandbox_network_mode", "sandbox_allowed_outbound_hosts"}
    extra = set(agent) - set(lh)
    assert not missing and not extra, (missing, extra)
    assert set(lh["flow_agent_function_tools"][0]) == set(agent["flow_agent_function_tools"][0])
    print("  ✓ mismas claves de configuración que el agente de La Huerta en producción")
print("OK: definición del workflow válida")
