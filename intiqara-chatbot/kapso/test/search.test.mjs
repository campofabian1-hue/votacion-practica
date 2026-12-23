// node kapso/functions/catalog-search-products/test.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const src = readFileSync(new URL("../functions/catalog-search-products/index.js", import.meta.url), "utf8");
const handler = new Function(src + "; return handler;")();
const call = async (input, wrap = true) => {
  const r = await handler(new Request("http://x", { method: "POST", body: JSON.stringify(wrap ? { input, execution_context: {} } : input) }));
  return { status: r.status, body: await r.json() };
};

let r = await call({ query: "busco un crossbody negro" });
assert.equal(r.status, 200);
const refs = r.body.products.map(p => p.reference);
for (const ref of ["TIKA", "QORI", "SAM", "INTI"]) assert.ok(refs.slice(0, 5).includes(ref), "crossbody negro debe traer " + ref + ": " + refs);

r = await call({ query: "bolso con acentos RIÑONERA" }, false); // body sin envolver
assert.equal(r.status, 200);
assert.ok(r.body.products.some(p => p.reference === "SAM"), "riñonera -> SAM");

r = await call({ query: "tikaa" }); // sin coincidencias
assert.equal(r.body.count, 0);

r = await call({ query: "morral para viaje", limit: 999 });
assert.ok(r.body.products.length <= 30);
assert.equal(r.body.products[0].reference, "QUILLA");

r = await call({ query: "cosmetiquera" });
const cq = r.body.products.find(p => p.reference === "COSMETIQUERA");
assert.ok(cq, "COSMETIQUERA está en la tienda: debe ofrecerse");
assert.equal(cq.in_stock, true); assert.ok(!cq.colors || cq.colors.every(c => c !== "rosada"), "rosada no está en la tienda");

r = await call({ query: "tika" });
const t = r.body.products[0];
assert.equal(t.price, 138000); assert.equal(t.currency, "COP"); assert.equal(t.in_stock, true);
assert.ok(!("stock" in t) && !("quantity" in t));

assert.equal((await call({})).status, 400);
assert.equal((await call({ query: "  " })).status, 400);
r = await call({ query: "tika" });
assert.match(r.body.products[0].image_url, /^https:\/\/intiqara\.com\/wp-content\/uploads\/.+\.(png|jpe?g|gif)$/i, "TIKA debe traer foto HTTPS");
r = await call({ query: "huayna" });
const hu = r.body.products.find(p => p.reference === "HUAYNA");
assert.ok(hu && hu.in_stock === false, "HUAYNA se devuelve como no disponible");
assert.ok(!hu.colors || hu.colors.length === 0, "sin colores ofrecidos");
r = await call({ query: "cosmetiquera rosada" });
assert.ok(!r.body.products.some(p => p.reference === "HUAYNA"), "no aparece en búsquedas no relacionadas");
assert.ok(!("out_of_stock_count" in r.body), "no se exponen agotados al modelo");
r = await call({ query: "qara" });
assert.equal(r.body.products[0].fotos_por_color.negro.startsWith("https://intiqara.com/wp-content/"), true, "QARA negro debe traer su foto de la tienda");
console.log("OK: todas las pruebas de catalog-search-products pasaron");
