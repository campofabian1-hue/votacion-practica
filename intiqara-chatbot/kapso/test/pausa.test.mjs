// El bot se pausa cuando el equipo escribe desde el celular (origin business_app).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHmac } from "node:crypto";

const src = readFileSync(new URL("../src/cerrar-inactivas.js", import.meta.url), "utf-8");
const handler = new Function(`${src}\nreturn handler;`)();
const env = { KAPSO_API_KEY: "k", WEBHOOK_SECRET: "s" };

async function enviar(origin, estado, segundos = 60) {
  const cambios = [];
  globalThis.fetch = async (url, opts = {}) => {
    if (opts.method === "PATCH") { cambios.push([String(url), JSON.parse(opts.body)]); return Response.json({}); }
    return Response.json({ data: estado ? [{ id: "e1", status: estado }] : [] });
  };
  const raw = JSON.stringify({ message: { timestamp: String(1000 + segundos), kapso: { origin, direction: "outbound" } },
    conversation: { id: "c1", status: "active", kapso: { last_inbound_at: new Date(1000 * 1000).toISOString() } } });
  const firma = createHmac("sha256", "s").update(raw).digest("hex");
  const res = await handler(new Request("https://x", { method: "POST", body: raw, headers: { "x-webhook-signature": firma } }), env);
  return { cambios, json: await res.json() };
}

let r = await enviar("business_app", "waiting");
assert.equal(r.json.resultados[0].accion, "pausado");
assert.match(r.cambios[0][0], /workflow_executions\/e1$/);
assert.deepEqual(r.cambios[0][1], { workflow_execution: { status: "handoff" } });
r = await enviar("cloud_api", "waiting");
assert.equal(r.cambios.length, 0);
r = await enviar("business_app", null);
assert.equal(r.cambios.length, 0);
r = await enviar("business_app", "waiting", 1); // bienvenida automática de la app
assert.equal(r.cambios.length, 0);
console.log("OK: pausa al escribir desde el celular");
