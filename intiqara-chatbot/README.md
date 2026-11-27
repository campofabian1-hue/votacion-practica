# Chatbot de pedidos IntiQara (WhatsApp)

MVP: asesor de ventas por WhatsApp que recomienda, cotiza y toma pedidos del catálogo 2026 (bolsos y morrales).
Detalle de producto y reglas: `base-conocimiento.md`.

## Arquitectura
```
Cliente ─► WhatsApp Cloud API ─► POST /webhook (FastAPI)
                                   │
                                   ▼
                          agent.py  (Claude + herramientas)
                           │   ▲
        buscar_catalogo ───┤   │  precios, totales y validaciones
        detalle_referencia │   │  viven en CÓDIGO (pricing.py),
        calcular_total ────┤   │  no en el modelo
        registrar_pedido ──┤──► orders.py ─► Google Sheets (o pedidos.jsonl)
        pasar_a_asesor ────┘──► aviso por WhatsApp al asesor
```
- `data/catalogo.json`: fuente única de verdad (se regenera con `python tools/build_catalog.py`).
- `app/pricing.py`: detal vs. mayor, mínimo mayorista (`MIN_MAYORISTA`), referencias sin precio mayor.
- El bot nunca promete stock, envío, pago ni garantía: deriva a un asesor.

## Probar
```bash
pip install -r requirements.txt
python -m pytest -q tests                 # sin API key
export ANTHROPIC_API_KEY=...              # chat real en terminal
python chat_consola.py
```

## Conectar WhatsApp con Kapso (sandbox)
1. En Kapso: copiar la **API key** del proyecto y el **phone number ID** del número sandbox.
2. Variables: `WA_PROVIDER=kapso`, `KAPSO_API_KEY`, `KAPSO_PHONE_NUMBER_ID`, `ANTHROPIC_API_KEY`, `ADVISOR_PHONE`.
3. Publicar el servidor con HTTPS: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
   (para pruebas locales, un túnel como ngrok o cloudflared).
4. En Kapso, configurar el webhook del número hacia `https://TU-DOMINIO/webhook` y usar **Send Test** para ver el payload real.
5. Escribir al número sandbox desde su WhatsApp y probar un pedido completo.

Verificado en la documentación de Kapso: envío por `POST https://api.kapso.ai/meta/whatsapp/v24.0/{phone_number_id}/messages`
con cabecera `X-API-Key` y cuerpo igual al de Meta; el webhook lleva `X-Webhook-Event` y `X-Webhook-Signature`.
**No verificado** (docs.kapso.ai no fue accesible): forma exacta del payload entrante, algoritmo de la firma y detalles del sandbox.
`app/inbound.py` acepta el formato Meta y formas probables de Kapso; si el payload real difiere, ajustar `_kapso()`.
La firma (HMAC-SHA256 hex) se valida solo con `KAPSO_VERIFY_SIGNATURE=true`; activarla tras confirmar el algoritmo.

Alternativa: Meta Cloud API directa con `WA_PROVIDER=meta` (`WA_ACCESS_TOKEN`, `WA_PHONE_NUMBER_ID`, `WA_VERIFY_TOKEN`).
Google Sheets (opcional): cuenta de servicio, compartir la hoja con ella, `GOOGLE_SHEET_ID` y `GOOGLE_CREDENTIALS_FILE`.

## Pendiente antes de producción
- Confirmar payload y firma de Kapso con un webhook de prueba real y activar `KAPSO_VERIFY_SIGNATURE`.
- Sesiones en SQLite (`bot.sqlite3`): suficiente para una instancia; con varias réplicas usar Redis/Postgres.
- Definir con el dueño: mínimo mayorista, envíos, pagos, garantía, stock, colores de morrales y medidas dudosas.
- Plantillas de WhatsApp aprobadas si se escribe fuera de la ventana de 24 h.
- Fotos de producto (WhatsApp permite enviar imágenes con URL).
