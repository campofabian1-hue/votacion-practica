# Plan de ejecución — Bot IntiQara en Kapso

## Construido y probado localmente
- [x] 6 functions (búsqueda, cotización, cliente, pedido, envío, cierre por inactividad) — 9 + 18 pruebas en runtime tipo Worker.
- [x] Workflow `intiqara-sales-agent`: prompt bloques A–I adaptados (usted, mayorista cotizado y escalado al cerrar, medios de pago, comprobante → handoff).
- [x] Botones y listas con UI skills nativas de Kapso (no requieren secreto).
- [x] `deploy.py` idempotente con seguro anti-proyecto ajeno y prefijo `intiqara-` en todos los slugs.
- [x] Verificado contra la API real de Kapso (solo lectura): modelo `claude-haiku-4-5` y número sandbox resueltos; estructura del agente idéntica a la del agente de La Huerta en producción.

## Pendiente (requiere el proyecto IntiQara en Kapso)
- [ ] Crear proyecto + API key + sesión sandbox (usted, en el panel; la API no permite crear proyectos).
- [ ] `python3 kapso/deploy.py` y secreto `KAPSO_API_KEY` de la function de cierre.
- [ ] Pruebas de aceptación en WhatsApp:
  1 saludo con marca + trayectoria · 2 "busco un crossbody negro" → TIKA/QORI/SAM/INTI · 3 color inexistente → alternativas ·
  4 pedido completo (nombre → cédula → ciudad → dirección → pago) con número IQ-… y medios de pago ·
  5 pedido con un ítem inválido → 409, re-encuadre, sin pedido parcial · 6 reclamo → handoff a Inbox ·
  7 8 min de silencio → conversación `ended` · 8 conversaciones paralelas sin mezclar contexto.

## Pendiente del negocio
- Tabla de fletes (`TARIFAS` en `src/catalog-get-shipping-quote.js`), mínimo mayorista, garantía/devoluciones, términos de LOVER, colores de morrales.
