# INDEX — Decisiones, bugs pisados y pendientes (bot IntiQara)

## Decisiones
- Marca: IntiQara® (desde 1990; 36 años en 2026). País: Colombia. Productos: bolsos y morrales en cuero (33 referencias, `data/catalogo.json`).
- Plataforma: Kapso (workflows + functions + trigger WhatsApp). LLM: `claude-haiku-4-5`, temperatura 0.4.
- Fuente de verdad del catálogo: **JSON embebido en la función** (sin ERP/Shopify/Woo). Sin inventario en vivo: `in_stock` siempre `null`.
- Nombre del asesor virtual: **IntiQara**.
- Alertas: sin número de asesor → las escaladas van a la **Inbox de Kapso** (`handoff_to_human`). Si luego hay número, agregar aviso por WhatsApp.
- Pruebas: **Kapso Sandbox** (sin celulares fijos en el código).
- Medios de pago: Nequi 3165852506, Daviplata 3165852506, Bancolombia (Ahorros) 91239005280, llave Davivienda @davi3166559737, link de pago, Addi y Sistecredito, contraentrega (anticipo $25.000). Pago por transferencia + comprobante por chat → handoff.
- Proyecto Kapso: **uno por cliente**, con su propia API key. La clave guardada en la sesión del 27-nov era del proyecto de La Huerta: NO se desplegó ahí.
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
- Proyecto Kapso de IntiQara + API key.
- Tabla de fletes, medios de pago/link de pago, garantía y devoluciones, mínimo mayorista, términos de la promo LOVER.
- Colores de los morrales (PDF con imágenes) y medidas dudosas (RUMI, SÚA, MAKI).
- Contenido del Linktree (bloqueado desde este entorno).

## Bugs/trampas encontrados en esta sesión
- Slugs genéricos (`cerrar-inactivas`, `catalog-*`) chocan entre clientes si se comparte proyecto → prefijo `intiqara-` obligatorio.
- Function secrets requieren la function **desplegada** antes de crearlos (422 si no).
- `tool_only` no es aceptado por Sonnet/Opus 5.5 en Kapso; con Haiku 4.5 sí (igual que La Huerta).
- La API de Kapso no crea proyectos: se crean en el panel.
- Plan gratuito de Kapso: máximo 5 Cloudflare Workers → `guardar_cliente` se fusionó en `crear_pedido`. `deploy.py` poda functions `intiqara-*` obsoletas.
- Desplegado el 27-nov en el proyecto IntiQara (workflow `intiqara-sales-agent`, ids en `deploy.state.json`).
