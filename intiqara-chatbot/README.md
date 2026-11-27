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

## Conectar WhatsApp
1. Crear app en Meta for Developers → WhatsApp → obtener `WA_ACCESS_TOKEN` y `WA_PHONE_NUMBER_ID`.
2. Copiar `.env.example` a `.env` y completar; cargarlas como variables de entorno.
3. `uvicorn app.main:app --host 0.0.0.0 --port 8000` en un servidor con HTTPS (Render, Railway, Fly.io…).
4. En Meta, configurar el webhook `https://TU-DOMINIO/webhook` con el `WA_VERIFY_TOKEN`.
5. Google Sheets (opcional): cuenta de servicio, compartir la hoja con ella, `GOOGLE_SHEET_ID` y `GOOGLE_CREDENTIALS_FILE`.

## Pendiente antes de producción
- Validar firma `X-Hub-Signature-256` del webhook (hay un TODO en `main.py`).
- Sesiones en memoria → Redis/DB (se pierden al reiniciar y no escalan a varios procesos).
- Definir con el dueño: mínimo mayorista, envíos, pagos, garantía, stock, colores de morrales y medidas dudosas.
- Plantillas de WhatsApp aprobadas si se escribe fuera de la ventana de 24 h.
- Fotos de producto (WhatsApp permite enviar imágenes con URL).
