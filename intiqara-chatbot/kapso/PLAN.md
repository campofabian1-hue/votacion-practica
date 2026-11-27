# Plan de ejecución — Bot de ventas IntiQara en Kapso

Decisiones tomadas: ver `memory/INDEX.md`. Estado: [x] hecho · [ ] pendiente · [~] bloqueado/por confirmar.

## Funciones (Cloudflare Workers en Kapso)
- [x] `catalog-search-products` — sinónimos, scoring, tope 30, sin cantidades de stock, 9 pruebas (`node functions/catalog-search-products/test.mjs`).
- [ ] `catalog-upsert-customer` — sin ERP: guarda/recupera cliente por cédula y teléfono (almacenamiento por definir: KV de Cloudflare o Google Sheets).
- [ ] `catalog-create-order` — sin ERP no hay stock en vivo: valida referencia/color/precio contra el catálogo, crea pedido PENDIENTE y devuelve resumen; 409 solo para referencias/colores inexistentes o sin precio mayor.
- [ ] `catalog-get-shipping-quote` — necesita la tabla de fletes de la marca (pendiente del dueño).
- [ ] `close-stale-conversations` — PATCH `/whatsapp/conversations/{id}` con `{"whatsapp_conversation":{"status":"ended"}}`; requiere `KAPSO_API_KEY` y la scheduled task `*/5 * * * *`.
- [ ] `notify-advisor` — alerta por WhatsApp al `ADMIN_WHATSAPP_NUMBER` en cada handoff y pedido.

## Workflow
- [ ] `workflows/bolsos-sales-agent/workflow.js` — modelo `claude-haiku-4-5`, temperatura 0.4, herramientas: las funciones + `complete_task` + `handoff_to_human`. System prompt con los bloques A–I del prompt maestro, adaptado: usted, mayorista cotizado y escalado al cerrar.
- [ ] Trigger de WhatsApp inbound (sandbox, luego producción).

## Infraestructura
- [~] `.mcp.json` con la API key de Kapso — falta URL/formato del servidor MCP de Kapso (docs.kapso.ai no accesible desde este entorno). La clave va por variable de entorno, nunca en el repo.
- [~] Despliegue de funciones/workflow en Kapso — requiere acceso a la cuenta de Kapso; este entorno no puede alcanzar `api.kapso.ai` ni `docs.kapso.ai`. Ver "Despliegue" abajo.
- [ ] Secrets en Kapso: `KAPSO_API_KEY`, `ADMIN_WHATSAPP_NUMBER` (+ `ERP_*` solo si se elige ERP).
- [ ] Dos números de prueba en el sandbox.

## Pruebas de aceptación (criterios del prompt maestro)
1 saludo cálido · 2 sinónimos (crossbody → manos libres) · 3 sin ofrecer agotados · 4 orden completa sin confundir IDs · 5 orden con ítem inválido → re-encuadre · 6 reclamo → handoff + alerta · 7 cierre a los 8 min · 8 dos números en paralelo.
(2 ya cubierto por la prueba automática de la función.)

## Despliegue (manual, mientras no haya acceso a Kapso desde aquí)
Desde su computador, con la CLI/MCP de Kapso y su API key: subir cada carpeta de `functions/` y `workflows/`. Si me pega la salida o los errores, ajusto `config.json` al esquema real.
