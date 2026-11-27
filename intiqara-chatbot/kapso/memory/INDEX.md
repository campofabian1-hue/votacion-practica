# INDEX — Decisiones, bugs pisados y pendientes (bot IntiQara)

## Decisiones
- Marca: IntiQara® (desde 1990; 36 años en 2026). País: Colombia. Productos: bolsos y morrales en cuero (33 referencias, `data/catalogo.json`).
- Plataforma: Kapso (workflows + functions + trigger WhatsApp). LLM: `claude-haiku-4-5`, temperatura 0.4.
- Fuente de verdad del catálogo: **JSON embebido en la función** (sin ERP/Shopify/Woo). Sin inventario en vivo: `in_stock` siempre `null`.
- Alertas al asesor: **WhatsApp** (opción B) vía `ADMIN_WHATSAPP_NUMBER`.
- Tratamiento: **usted**.
- Mayorista: el bot **cotiza el precio por mayor del catálogo** y **escala a humano al cerrar** (asesor confirma mínimo, stock y pago). YURAK, MUNAY y LOVER no tienen precio por mayor → escalar.
- Cierre de conversaciones inactivas: 8 min, scheduled task cada 5 min.

## Relación con el MVP en Python (`../app`)
Primer MVP (FastAPI + Claude Sonnet + webhook Kapso/Meta) sigue en el repo como prototipo y fuente de la lógica de precios.
La ruta principal pasa a ser Kapso (`kapso/`); no mantener dos bots en producción a la vez.

## Bugs/trampas a evitar (del prompt maestro)
- Kapso envuelve el body: `const body = raw && raw.input ? raw.input : raw` (aplicado y probado en `catalog-search-products`).
- Tope defensivo de `limit` a 30 (aplicado).
- Duplicado de contacto: capturar el error y reusar el ID (para `catalog-upsert-customer`).
- Haiku puede mezclar IDs de productos parecidos: el prompt exige re-citar nombre + precio antes de crear la orden.
- No inventar stock, tiempos de entrega, descuentos ni garantías.

## Pendientes / datos que faltan
- Nombre del asesor virtual, dos celulares de prueba, número del asesor (`ADMIN_WHATSAPP_NUMBER`).
- Tabla de fletes, medios de pago/link de pago, garantía y devoluciones, mínimo mayorista, términos de la promo LOVER.
- Colores de los morrales (PDF con imágenes) y medidas dudosas (RUMI, SÚA, MAKI).
- Formato de `config.json`, `.mcp.json` y sandbox de Kapso (docs bloqueadas desde este entorno).
- Contenido del Linktree (bloqueado desde este entorno).
