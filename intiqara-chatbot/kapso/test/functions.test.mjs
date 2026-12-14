// node kapso/test/functions.test.mjs — pruebas de todas las functions en runtime tipo Worker.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
// Tienda simulada: toda variación existe con 50 unidades, salvo las listadas en AGOTADAS.
const AGOTADAS = new Set();
globalThis.fetch = async (url) => {
  const m = /\/products\/(\d+)$/.exec(String(url));
  const id = m ? Number(m[1]) : 0;
  return { ok: true, json: async () => ({ id, is_in_stock: !AGOTADAS.has(id), stock_availability: { text: "50 disponibles" } }) };
};

const load = (slug) => new Function(readFileSync(new URL(`../functions/${slug}/index.js`, import.meta.url), "utf8") + "; return handler;")();
class FakeKV { constructor() { this.m = new Map(); }
  async get(k, o) { const v = this.m.get(k); if (v == null) return null; return o && o.type === "json" ? JSON.parse(v) : v; }
  async put(k, v) { this.m.set(k, String(v)); } async delete(k) { this.m.delete(k); } }
const kapso = (input, phone = "573001234567") => ({ input, execution_context: { context: { phone_number: phone } },
  whatsapp_context: { conversation: { phone_number: phone } } });
async function call(h, payload, env = {}, headers = {}) {
  const r = await h(new Request("https://x/invoke", { method: "POST", headers, body: typeof payload === "string" ? payload : JSON.stringify(payload) }), env);
  const text = await r.text(); let body; try { body = JSON.parse(text); } catch { body = text; }
  return { status: r.status, body };
}
let n = 0; const ok = (m) => { n++; console.log("  ✓", m); };

// ---------- quote ----------
const quote = load("catalog-quote-order");
let r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "tika", color: "Camel", cantidad: 2 }, { ref: "NECESER", color: "azul", cantidad: 1 }] }));
assert.equal(r.status, 200); assert.equal(r.body.total_productos, 2 * 138000 + 120000); assert.equal(r.body.total_texto, "$396.000");
assert.equal(r.body.lineas[0].id, "TIKA"); ok("cotiza detal con total y formato COP");
r = await call(quote, kapso({ tipo: "mayor", items: [{ ref: "QORI", color: "rojo", cantidad: 6 }] }));
assert.equal(r.body.total_productos, 6 * 120000); assert.equal(r.body.requiere_asesor, true); ok("cotiza mayor y marca requiere_asesor");
r = await call(quote, kapso({ tipo: "mayor", items: [{ ref: "YURAK", color: "rojo", cantidad: 2 }, { ref: "TIKA", color: "negro", cantidad: 1 }] }));
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].motivo, "sin_precio_mayor"); assert.equal(r.body.valid_items[0].ref, "TIKA"); ok("409 si la referencia no tiene precio mayor, con valid_items");
r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "KIREL", color: "morado", cantidad: 1 }] }));
assert.equal(r.status, 409); assert.ok(r.body.invalid_items[0].colores_disponibles.includes("negro")); ok("409 color no disponible + colores válidos");
r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "XYZ", cantidad: 1 }] }));
assert.equal(r.status, 409); ok("409 referencia inexistente");
r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "QUILLA", cantidad: 1 }] }));
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].motivo, "color_requerido"); assert.ok(r.body.invalid_items[0].colores_disponibles.length > 0); ok("sin color: pide color y da los disponibles en la tienda");
r = await call(quote, { tipo: "otro", items: [] }); assert.equal(r.status, 400);
r = await call(quote, "no-json"); assert.equal(r.status, 400); ok("400 en entrada inválida");

// ---------- create order ----------
const create = load("catalog-create-order");
const env = { KV: new FakeKV() };
const cust = { name: "Ana Pérez", identification: "1085123456", city: "Pasto", address: "Cra 25 # 10-20, Centro" };
r = await call(create, kapso({ customer: cust, tipo: "detal", items: [{ ref: "SAM", color: "rojo", cantidad: 1 }] }), env);
const cid = r.body.customer_id;
assert.equal(r.body.customer_created, true);
assert.equal(r.status, 201); assert.match(r.body.number, /^IQ-\d{6}-[0-9A-F]{4}$/); assert.equal(r.body.total, 165000);
assert.equal(r.body.medios_de_pago.find(m => m.medio === "Nequi").numeros[0], "3165852506");
assert.deepEqual(r.body.medios_de_pago.map(m => m.medio).slice(3), ["Llave Davivienda", "Link de pago (tarjeta débito y crédito)", "Addi y Sistecredito", "Contraentrega"]);
const saved = await env.KV.get("order:" + r.body.number, { type: "json" }); assert.equal(saved.status, "pendiente_pago_y_confirmacion");
assert.equal(saved.whatsapp, "573001234567"); ok("crea pedido, lo guarda en KV y devuelve medios de pago");
r = await call(create, kapso({ customer: { ...cust, identification: "1.085.123.456" }, tipo: "detal", items: [{ ref: "TIKA", color: "camel", cantidad: 1 }] }, "573119999999"), env);
assert.equal(r.status, 201); assert.equal(r.body.customer_id, cid); assert.equal(r.body.customer_matched_by, "identification"); ok("cliente: encuentra primero por cédula (sin duplicar)");
r = await call(create, kapso({ customer: { ...cust, identification: "999" }, tipo: "detal", items: [{ ref: "TIKA", color: "camel", cantidad: 1 }] }), env);
assert.equal(r.status, 201); assert.equal(r.body.customer_matched_by, "phone"); assert.equal(r.body.customer_id, cid); ok("cliente: luego por teléfono, sin duplicar");
const antes = (await env.KV.get("orders:index", { type: "json" })).length;
r = await call(create, kapso({ customer: cust, tipo: "detal", items: [{ ref: "SAM", color: "rojo", cantidad: 1 }, { ref: "KIREL", color: "fucsia", cantidad: 1 }] }), env);
assert.equal((await env.KV.get("orders:index", { type: "json" })).length, antes);
assert.equal(r.status, 409); assert.equal(r.status, 409); ok("409 no crea pedido parcial");
r = await call(create, kapso({ customer: { name: "Ana" }, tipo: "detal", items: [{ ref: "SAM", color: "rojo", cantidad: 1 }] }), env);
assert.equal(r.status, 400); assert.deepEqual(r.body.faltan, ["identification", "city", "address"]); ok("400 si faltan datos del cliente");

// ---------- shipping ----------
const ship = load("catalog-get-shipping-quote");
r = await call(ship, kapso({ destination_city: "Pasto", items_count: 1 }));
assert.equal(r.body.shipping_cost, null); assert.equal(r.body.reason, "tarifa_no_configurada"); ok("envío sin tabla: por confirmar");
r = await call(ship, kapso({})); assert.equal(r.status, 400);

// ---------- cerrar-inactivas ----------
const cerrar = load("cerrar-inactivas");
const secret = "s3cr3t";
const body = JSON.stringify({ conversation: { id: "c1", status: "active" }, inactivity: { minutes: 8 } });
const enc = new TextEncoder();
const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
const sig = [...new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(body)))].map(b => b.toString(16).padStart(2, "0")).join("");
const calls = [];
globalThis.fetch = async (url, opts = {}) => { calls.push([String(url), opts.method || "GET", opts.body]);
  if (String(url).includes("/executions")) return Response.json({ data: [{ status: "waiting" }] });
  return Response.json({ ok: true }); };
r = await call(cerrar, body, { KAPSO_API_KEY: "k", WEBHOOK_SECRET: secret }, { "x-webhook-signature": sig });
assert.equal(r.status, 200); assert.equal(r.body.resultados[0].accion, "cerrada");
const patch = calls.find(c => c[1] === "PATCH"); assert.ok(patch[0].endsWith("/whatsapp/conversations/c1"));
assert.deepEqual(JSON.parse(patch[2]), { whatsapp_conversation: { status: "ended" } }); ok("cierra conversación a los 8 min con firma válida");
r = await call(cerrar, body, { KAPSO_API_KEY: "k", WEBHOOK_SECRET: secret }, { "x-webhook-signature": "mala" });
assert.equal(r.status, 401); ok("401 con firma inválida");
r = await call(cerrar, body, {}, {}); assert.equal(r.status, 500); ok("500 si faltan secretos");

console.log(`\nOK: ${n} pruebas de functions pasaron`);

// ---------- disponibilidad en vivo (la tienda manda sobre el archivo diario) ----------
globalThis.fetch = async (url) => { const m = /\/products\/(\d+)$/.exec(String(url)); const id = m ? Number(m[1]) : 0;
  return { ok: true, json: async () => ({ id, is_in_stock: !AGOTADAS.has(id), stock_availability: { text: "50 disponibles" } }) }; };
const pedidoTika = { tipo: "detal", items: [{ ref: "TIKA", color: "camel", cantidad: 1 }] };
r = await call(quote, kapso(pedidoTika));
assert.equal(r.status, 200);
AGOTADAS.add(2201); // se vendió después de la última sincronización
r = await call(quote, kapso(pedidoTika));
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].mensaje, "producto no disponible por el momento");
AGOTADAS.delete(2201); ok("agotado en vivo: bloquea aunque el archivo diario diga disponible");

const fetchOriginal = globalThis.fetch;
globalThis.fetch = async () => { throw new Error("tienda caída"); };
r = await call(quote, kapso(pedidoTika));
globalThis.fetch = fetchOriginal;
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].motivo, "producto_no_disponible"); ok("tienda caída: no vende (falla cerrada)");

globalThis.fetch = async () => ({ ok: true, json: async () => ({ id: 2201, is_in_stock: true, stock_availability: { text: "2 disponibles" } }) });
r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "TIKA", color: "camel", cantidad: 3 }] }));
globalThis.fetch = fetchOriginal;
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].mensaje, "producto no disponible por el momento"); ok("cantidad mayor al stock: no vende, sin mostrar cantidades");

r = await call(quote, kapso({ tipo: "detal", items: [{ ref: "COSMETIQUERA", color: "rosada", cantidad: 1 }] }));
assert.equal(r.status, 409); assert.equal(r.body.invalid_items[0].motivo, "color_no_disponible"); assert.ok(r.body.invalid_items[0].colores_disponibles.includes("rojo")); ok("color fuera de la tienda: no disponible, con alternativas");
