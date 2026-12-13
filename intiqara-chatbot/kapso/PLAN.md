# Plan de ejecución — Bot IntiQara en Kapso

## Construido y probado localmente
- [x] 5 functions (búsqueda, cotización, pedido+cliente, envío, cierre por inactividad; tope del plan gratuito) — 9 + 16 pruebas en runtime tipo Worker.
- [x] Workflow `intiqara-sales-agent`: prompt bloques A–I adaptados (usted, mayorista cotizado y escalado al cerrar, medios de pago, comprobante → handoff).
- [x] Botones y listas con UI skills nativas de Kapso (no requieren secreto).
- [x] `deploy.py` idempotente con seguro anti-proyecto ajeno y prefijo `intiqara-` en todos los slugs.
- [x] Verificado contra la API real de Kapso (solo lectura): modelo `claude-haiku-4-5` y número sandbox resueltos; estructura del agente idéntica a la del agente de La Huerta en producción.

## Desplegado en el proyecto IntiQara (27-nov)
- [x] Functions, workflow activo, trigger del sandbox y webhook de inactividad (8 min). 14 verificaciones en vivo OK.
- [ ] Secreto `KAPSO_API_KEY` en la function `IntiQara · Cerrar conversaciones inactivas` (manual: la API no permite leer ni que yo vea la clave).
- [ ] Pruebas de aceptación en WhatsApp:
  1 saludo con marca + trayectoria · 2 "busco un crossbody negro" → TIKA/QORI/SAM/INTI · 3 color inexistente → alternativas ·
  4 pedido completo (nombre → cédula → ciudad → dirección → pago) con número IQ-… y medios de pago ·
  5 pedido con un ítem inválido → 409, re-encuadre, sin pedido parcial · 6 reclamo → handoff a Inbox ·
  7 8 min de silencio → conversación `ended` · 8 conversaciones paralelas sin mezclar contexto.

## Pendiente del negocio
- Tabla de fletes (`TARIFAS` en `src/catalog-get-shipping-quote.js`), mínimo mayorista, garantía/devoluciones, términos de LOVER, colores de morrales.

## Opciones guardadas para más adelante
- **Mostrar productos con foto y botón (opción 2):** un mensaje por producto con su foto, precio y botón "Ver <REF>". Sirve para 2 o 3 productos a la vez. Maqueta: https://claude.ai/artifact/7kGLgiDz8LEbuvtGUy4yvv. No está activa; el bot usa la lista de texto.
