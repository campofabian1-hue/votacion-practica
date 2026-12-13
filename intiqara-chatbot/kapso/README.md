# Bot IntiQara en Kapso

Asesor virtual **IntiQara** (WhatsApp) que asesora, cotiza y toma pedidos del catálogo 2026.
Modelo `claude-haiku-4-5`, temperatura 0.4, trato de *usted*. Decisiones: `memory/INDEX.md`.

## Qué se despliega
| Recurso en Kapso | Slug | Para qué |
|---|---|---|
| Function | `intiqara-catalog-search-products` | Búsqueda con sinónimos (crossbody = manos libres, mochila = morral…) |
| Function | `intiqara-catalog-quote-order` | Valida referencia/color/cantidad y calcula total detal o mayor (409 si algo no existe) |
| Function | `intiqara-catalog-create-order` | Guarda al cliente en KV (cédula primero, luego teléfono, sin duplicar) + pedido pendiente + medios de pago oficiales |
| Function | `intiqara-catalog-get-shipping-quote` | Envío por ciudad (tabla `TARIFAS` vacía = "lo confirma un asesor") |
| Function (pública) | `intiqara-cerrar-inactivas` | Cierra conversaciones a los 8 min (webhook `whatsapp.conversation.inactive` firmado) |
| Workflow | `intiqara-sales-agent` | Start → Agente IntiQara (tools + botones/listas + handoff a Inbox) |
| Trigger | inbound_message | Número **Sandbox WhatsApp** del proyecto |

Medios de pago (en `src/catalog-create-order.js`): Nequi 3165852506 · Daviplata 3165852506 · Bancolombia (Ahorros) 91239005280 · Llave Davivienda @davi3166559737 · link de pago · Addi y Sistecredito · contraentrega (anticipo $25.000).

> El plan gratuito de Kapso permite **5 functions**; por eso el alta de cliente vive dentro de `crear_pedido`.

## Estado
Desplegado y auditado en vivo en el proyecto IntiQara (ver `deploy.state.json`). Para volver a desplegar tras cambios: `python3 kapso/deploy.py`.

## Desplegar (una vez creado el proyecto IntiQara en Kapso)
1. Kapso → crear proyecto **IntiQara** → Integrations → API keys → crear clave.
2. Kapso → WhatsApp → Sandbox → *Add Test Number* → activar con el código de 6 caracteres.
3. Con la clave del proyecto IntiQara:
   ```bash
   python3 kapso/deploy.py --check
   python3 kapso/deploy.py
   ```
   El script es idempotente (re-ejecutarlo actualiza) y **se niega a desplegar** en un proyecto con recursos de otro cliente.
4. Único paso manual: Functions → *IntiQara · Cerrar conversaciones inactivas* → Secrets → `KAPSO_API_KEY` = la clave del proyecto
   (o ejecutar el deploy con `KAPSO_API_KEY_FOR_SECRET=...`).
5. Escribir al número sandbox desde el celular registrado y correr las pruebas de aceptación de `PLAN.md`.

## Probar sin desplegar
```bash
bash kapso/test/run_all.sh
```
Editar código en `src/` (no en `functions/`, que se regenera con `python3 kapso/build.py`). El catálogo sale de `../data/catalogo.json`.
