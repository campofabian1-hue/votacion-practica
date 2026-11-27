# IntiQara — Base de conocimiento para chatbot de pedidos

Fuente: Catálogo "Bolsos y Carteras en Cuero 2026" (PDF, Drive).
Pendiente de confirmar: Linktree (no accesible desde este entorno), colores, envíos, pagos, WhatsApp, mínimo mayorista.

## Marca
- IntiQara® — bolsos, manos libres, neceser y cosmetiqueras en cuero. Catálogo 2026.
- Tono: elegante, cálido, artesanal. Frases de marca: "Artesanía experta, detalles impecables", "Cuero 100%", "Costuras excelentes, calidad garantizada".
- Dos precios: UND (detal) y al por mayor (sin cantidad mínima indicada en el catálogo).

## Productos (COP)
| Producto | Tipo | Precio UND | Precio mayor | Medidas (cm, aprox.) | Slogan |
|---|---|---|---|---|---|
| KIREL | Bolso | 150.000 | 130.000 | 14 x 27 x 8 | Nueva colección |
| NECESER | Accesorio | 120.000 | 95.000 | por confirmar | Accesorio indispensable |
| YURAK | Bolso grande | 185.000 | no indicado | 25 x 40 x 13 | Capacidad y elegancia |
| KILLARY | Manos libres | 150.000 | 130.000 | 18 x 26 x 9 | Cómodo, elegante y versátil |
| TIKA | Manos libres | 138.000 | 115.000 | 16 x 20 x 5.5 | El mejor compañero para el día a día |
| INTI | Bolso | 155.000 | 125.000 | 20 x 19 x 9 (por confirmar) | El detalle en cuero que transforma tu look |
| QORI | Bolso | 148.000 | 120.000 | 15 x 21 x 6 | Elegancia en cada paso |
| SHANTI | Bolso | 165.000 | 140.000 | 23 x 28 x 9.5 | Costuras excelentes, calidad garantizada |
| SAM | Bolso | 165.000 | 135.000 | 15 x 23 x 7 | Llévalo de la forma que más se adapte a ti |
| COSMETIQUERA | Accesorio | 75.000 | 55.000 | 15 x 26 (por confirmar) | Funcionalidad y estilo |
| CANDY | Manos libres, cuero 100% | 150.000 | 135.000 | 15 x 22 x 8 | Cada detalle, un tributo al arte en cuero |
| PRIMAVERA | Manos libres | 150.000 | 130.000 | 20 x 21 x 13 | Menos es más… pero mejor |
| KITTY / MINI KITTY | Manos libres | 105.000 | 95.000 | 14 x 18 x 10 | Diseños que desafían el tiempo |
| LOVER (PROMO) | Manos libres | 65.000 | no indicado | 16 x 21 x 8 | Cada costura, una promesa de durabilidad |

Las medidas del PDF están extraídas de texto sin imágenes: confirmar contra las fotos antes de publicar.

## Datos que faltan (preguntar al dueño)
1. Colores y stock por referencia.
2. Cantidad mínima para precio mayorista.
3. Ciudades/costo/tiempos de envío; contacto de WhatsApp; horarios.
4. Medios de pago (transferencia, Nequi, contraentrega, datáfono).
5. Garantías, cambios y devoluciones; términos de la promo LOVER ("aplican términos y condiciones").
6. Contenido del Linktree (links, tienda, redes).

## Flujo de pedido
1. Saludo y pregunta: ¿detal o por mayor?
2. Mostrar referencias (por tipo: bolso, manos libres, accesorio, promo).
3. Producto + color + cantidad.
4. Calcular total (precio UND o mayor según cantidad).
5. Datos: nombre, cédula/NIT si aplica, teléfono, ciudad, dirección, barrio.
6. Medio de pago y resumen del pedido para confirmar.
7. Entrega a un asesor humano con el resumen.

## Prompt del sistema (borrador)
```
Eres el asistente de ventas de IntiQara®, marca colombiana de bolsos y accesorios en cuero. Hablas en español, con tono cálido y elegante, mensajes cortos.
Usa SOLO la información de la base de conocimiento. Si no sabes algo (stock, colores, envío, pagos), di que lo confirmas con un asesor; nunca inventes.
Pregunta si la compra es al detal o al por mayor. Si es por mayor y el mínimo no está definido, dilo y pásalo a un asesor.
Recoge: producto, color, cantidad, nombre, teléfono, ciudad, dirección. Calcula el total y confirma el resumen antes de cerrar.
Precios en pesos colombianos. LOVER es promoción con términos y condiciones.
```
