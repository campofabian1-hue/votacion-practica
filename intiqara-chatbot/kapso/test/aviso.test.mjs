// El aviso al asesor usa la plantilla y cae a texto si Meta la rechaza.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../functions/catalog-create-order/index.js", import.meta.url), "utf-8");
const handler = new Function(`${src}\nreturn handler;`)();

Date.now = () => Date.UTC(2026, 11, 21, 15); // lunes 10 a. m. en Colombia: en horario

async function avisar(env, estados) {
  const enviados = [];
  globalThis.fetch = async (url, opts) => { enviados.push(JSON.parse(opts.body)); return new Response("{}", { status: estados.shift() }); };
  const body = { input: { accion: "avisar_asesor", resumen: "TIKA negro\nx1" }, whatsapp_context: { conversation: { phone_number: "573001112233" } } };
  const res = await handler(new Request("https://x", { method: "POST", body: JSON.stringify(body) }), env);
  return { enviados, aviso: (await res.json()).aviso_asesor };
}

let r = await avisar({ KAPSO_API_KEY: "k" }, [200]);
assert.equal(r.aviso, "enviado");
assert.equal(r.enviados[0].to, "573216808914");
assert.deepEqual(r.enviados[0].template.components[0].parameters.map(p => p.text), ["573001112233", "TIKA negro x1"]);
r = await avisar({ KAPSO_API_KEY: "k" }, [404, 200]);
assert.equal(r.aviso, "enviado_texto");
r = await avisar({}, []);
assert.equal(r.aviso, "no_configurado");
r = await avisar({ KAPSO_API_KEY: "k" }, [200]);
for (const [entra, sale] of [
  ["Quiere asesor. Interesado en morral grande. Teléfono: 573165852506", "Quiere asesor. Interesado en morral grande."],
  ["Cliente +57 316 585 2506 pide TIKA por 138.000", null],
  ["Pide TIKA, celular del cliente: 316-585-2506. Pasto", "Pide TIKA, Pasto"],
]) {
  globalThis.fetch = async (u, o) => { r = JSON.parse(o.body); return new Response("{}"); };
  await handler(new Request("https://x", { method: "POST", body: JSON.stringify({ input: { accion: "avisar_asesor", resumen: entra }, whatsapp_context: { conversation: { phone_number: "573165852506" } } }) }), { KAPSO_API_KEY: "k" });
  const texto = r.template.components[0].parameters[1].text;
  if (sale) assert.equal(texto.replace(/\s+/g, " "), sale); else assert.ok(texto.includes("138.000"));
}
const horarioAsesor = new Function(`${src}\nreturn horarioAsesor;`)();
const col = (dia, hora) => Date.UTC(2026, 11, dia, hora + 5); // 21 dic 2026 = lunes
assert.equal(horarioAsesor(col(21, 8)).en_horario, true);
assert.equal(horarioAsesor(col(26, 17)).en_horario, true);
for (const [dia, hora, cuando] of [[21, 7, "hoy"], [21, 18, "mañana"], [26, 18, "el lunes"], [27, 10, "mañana"], [26, 6, "hoy"]]) {
  const h = horarioAsesor(col(dia, hora));
  assert.equal(h.en_horario, false);
  assert.ok(h.mensaje_cliente.includes(`responderá ${cuando} desde`), `${dia} ${hora}: ${h.mensaje_cliente}`);
}
Date.now = () => col(26, 21); // sábado de noche
r = await avisar({ KAPSO_API_KEY: "k" }, [200]);
assert.equal(r.enviados[0].template.components[0].parameters[1].text, "(Fuera de horario) TIKA negro x1");
console.log("OK: aviso al asesor");
