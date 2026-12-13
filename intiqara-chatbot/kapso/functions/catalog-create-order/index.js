// catalog-create-order — IntiQara. Re-valida ítems contra el catálogo, guarda/recupera al cliente (cédula primero,
// luego teléfono; nunca duplica) y crea el pedido PENDIENTE en el KV.
// (El plan gratuito de Kapso permite 5 functions: el upsert de cliente vive aquí.)
// Si algún ítem es inválido responde 409 y NO crea el pedido. Devuelve los medios de pago oficiales.
// ---- Común IntiQara (se inyecta en cada function al construir) ----
const CATALOG = [
 {
  "ref": "KIREL",
  "categoria": "bolso de hombro",
  "linea": "bolsos",
  "precio_detal": 150000,
  "precio_mayor": 130000,
  "medidas_cm": "14 x 27 x 8",
  "colores": [
   "lima",
   "negro",
   "camel",
   "azul claro",
   "blanco"
  ],
  "notas": "Nueva colección. Correas con hebilla y llavero de cuero.",
  "slogan": "Nueva colección",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/05/KIREL-VERDE-FRONT.png",
  "fotos_color": {
   "blanco": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-blanco.jpg",
   "azul claro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-azul-claro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-miel.jpg",
   "lima": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-lima.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-negro.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "YURAK",
  "categoria": "bolso grande",
  "linea": "bolsos",
  "precio_detal": 185000,
  "precio_mayor": null,
  "medidas_cm": "25 x 40 x 13",
  "colores": [
   "crema",
   "rojo",
   "negro",
   "cognac",
   "café"
  ],
  "notas": "Bolsillo frontal con cierre.",
  "slogan": "Capacidad y elegancia",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/07/YURAK-MOSTAZA-FRONT.png",
  "fotos_color": {
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-cafe.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-negro.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-beige.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-rojo.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "KILLARY",
  "categoria": "bolso de hombro",
  "linea": "bolsos",
  "precio_detal": 150000,
  "precio_mayor": 130000,
  "medidas_cm": "18 x 26 x 9",
  "colores": [
   "crema",
   "rojo",
   "plateado",
   "cobre",
   "rosa cobre",
   "café oscuro"
  ],
  "notas": "Correas con hebilla.",
  "slogan": "Cómodo, elegante y versátil",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/07/KILLARY-CAFE-ENCERADO-FRONT.png",
  "fotos_color": {
   "cobre": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-cobre.jpg",
   "café oscuro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-cafe-oscuro.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-rojo.jpg",
   "crema": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-crema.jpg",
   "plateado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-plateado.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "SHANTI",
  "categoria": "bolso de mano",
  "linea": "bolsos",
  "precio_detal": 165000,
  "precio_mayor": 140000,
  "medidas_cm": "23 x 28 x 9.5",
  "colores": [
   "beige",
   "verde menta",
   "rojo",
   "rojo envejecido",
   "negro",
   "camel"
  ],
  "notas": "Cierres laterales y correa larga; algunos con detalle floral.",
  "slogan": "Costuras excelentes, calidad garantizada",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/02/SHANTY-NEW-ROJO2-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-negro.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-beige-mariposas.jpg",
   "verde menta": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-verde.jpg",
   "rojo envejecido": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-rojo-encerado.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanti-camel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "PRIMAVERA",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 150000,
  "precio_mayor": 130000,
  "medidas_cm": "20 x 21 x 13",
  "colores": [
   "crema",
   "verde menta",
   "rojo",
   "negro"
  ],
  "notas": "Llavero de eslabones de cuero; bolsillo trasero con cierre.",
  "slogan": "Para quien entiende que menos es más… pero mejor",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/02/PRIMAVERA-NEW-ROJO-FRONT.png",
  "fotos_color": {
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-rojo.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-negro.jpg",
   "crema": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-crema.jpg",
   "verde menta": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-verde-menta.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "TIKA",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 138000,
  "precio_mayor": 115000,
  "medidas_cm": "16 x 20 x 5.5",
  "colores": [
   "rojo",
   "negro",
   "azul",
   "moka con tejido azul",
   "mostaza",
   "camel",
   "taupe",
   "crema"
  ],
  "notas": "Solapa con trenzado en X, correa cruzada.",
  "slogan": "El mejor compañero para el día a día",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/Tika-Miel-Front.png",
  "fotos_color": {
   "crema": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-beige.jpg",
   "taupe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-camel.jpg",
   "mostaza": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-naranja.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-miel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "INTI",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 155000,
  "precio_mayor": 125000,
  "medidas_cm": "20 x 19 x 9",
  "colores": [
   "rojo",
   "negro",
   "camel con taupe"
  ],
  "notas": "Convertible: bolso de mano, mochilita o cruzado.",
  "slogan": "El detalle en cuero que transforma tu look",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/10/INTI-NEGRO-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/inti-negro.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/inti-rojo.jpg",
   "camel con taupe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/inti-camel-taupe.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QORI",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 148000,
  "precio_mayor": 120000,
  "medidas_cm": "15 x 21 x 6",
  "colores": [
   "gris",
   "café",
   "negro",
   "verde menta",
   "vino",
   "rojo"
  ],
  "notas": "Acolchado en rombos; correa tejida intercambiable en varios diseños.",
  "slogan": "Elegancia en cada paso",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/10/QORI-UVA.png",
  "fotos_color": {
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-cafe.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-rojo.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-negro.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-gris.jpg",
   "verde menta": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-verde-menta.jpg",
   "vino": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-vino.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "SAM",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 165000,
  "precio_mayor": 135000,
  "medidas_cm": "15 x 23 x 7",
  "colores": [
   "negro",
   "rojo",
   "gris",
   "camel"
  ],
  "notas": "Se usa cruzado o como riñonera (cinturón).",
  "slogan": "Llévalo de la forma que más se adapte a ti",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/11/SAM-ROJO-CORREA.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sam-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sam-miel.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sam-gris.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sam-rojo.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "CANDY",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 150000,
  "precio_mayor": 135000,
  "medidas_cm": "15 x 22 x 8",
  "colores": [
   "crema",
   "rojo"
  ],
  "notas": "Manija y correa decorada.",
  "slogan": "Cada detalle, un tributo al arte en cuero",
  "material": "cuero 100%",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/07/CANDY-MIEL.png",
  "fotos_color": {
   "naranja": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-naranja.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-miel.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-rojo.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "KITTY",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 105000,
  "precio_mayor": 95000,
  "medidas_cm": "14 x 18 x 10",
  "colores": [
   "vino perforado",
   "amarillo",
   "verde estampado",
   "blanco",
   "rojo",
   "azul agua"
  ],
  "notas": "Tipo baúl con asas y correa larga. MINI KITTY aparece en el catálogo sin precio propio.",
  "slogan": "Diseños que desafían el tiempo, no las tendencias",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/02/MINIKITTY-NEW-AZUL-FRONT.png",
  "fotos_color": {
   "amarillo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-amarillo.jpg",
   "blanco": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-blanco.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-rojo.jpg",
   "azul agua": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-azul-agua.jpg",
   "vino perforado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-vino-perforado.jpg"
  },
  "agotado": false,
  "colores_agotados": [
   "rojo"
  ]
 },
 {
  "ref": "NECESER",
  "categoria": "accesorio",
  "linea": "bolsos",
  "precio_detal": 120000,
  "precio_mayor": 95000,
  "medidas_cm": "14 x 27 x 8",
  "colores": [
   "verde militar",
   "negro",
   "camel",
   "beige",
   "arena",
   "café",
   "azul marino"
  ],
  "notas": "Asa de mano y cierre superior.",
  "slogan": "Accesorio indispensable",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/10/NECESER-CAMEL-CAFE-FRONT.png",
  "fotos_color": {
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-camel.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-miel.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-cafe.jpg",
   "azul marino": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-azul-marino.jpg",
   "verde militar": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-verde-militar.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-negro.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "COSMETIQUERA",
  "categoria": "accesorio",
  "linea": "bolsos",
  "precio_detal": 75000,
  "precio_mayor": 55000,
  "medidas_cm": "15 x 26",
  "colores": [
   "beige",
   "crema",
   "negro",
   "azul claro",
   "camel",
   "gris verdoso",
   "rojo",
   "topo",
   "azul acero",
   "vino",
   "rosado"
  ],
  "notas": "Forma hexagonal con muñequera.",
  "slogan": "Funcionalidad y estilo",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/02/Cosmetiquera-NUDE-FRONT.png",
  "fotos_color": {
   "rosado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-rosado.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-beige.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-cafe.jpg",
   "dorada": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-dorada.jpg",
   "morado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-morado.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-miel.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-rojo.jpg",
   "gris verdoso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-gris-verdoso.jpg",
   "azul acero": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-azul-acero.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-negro.jpg",
   "vino": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-vino.jpg"
  },
  "agotado": true,
  "colores_agotados": []
 },
 {
  "ref": "LOVER",
  "categoria": "manos libres (promo)",
  "linea": "bolsos",
  "precio_detal": 65000,
  "precio_mayor": null,
  "medidas_cm": "16 x 21 x 8",
  "colores": [
   "rosado liso",
   "rosado estampado geométrico",
   "rosado estampado azul/amarillo",
   "blanco osos café",
   "blanco osos beige",
   "blanco geométrico azul/amarillo",
   "azul marino liso",
   "azul marino estampado multicolor"
  ],
  "notas": "PROMOCIÓN. Aplican términos y condiciones (no detallados).",
  "slogan": "Cada costura, una promesa de durabilidad y distinción",
  "material": null,
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/LOVER-NEGRO-FRONT.png",
  "fotos_color": {
   "rosado estampado geométrico": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-estampado-geometrico.jpg",
   "rosado estampado azul/amarillo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-estampado-azul-amarillo.jpg",
   "blanco geométrico azul/amarillo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-blanco-geometrico-azul-amarillo.jpg",
   "blanco osos café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-blanco-osos-cafe.jpg",
   "rosado liso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-liso.jpg",
   "azul marino liso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-azul-marino-liso.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QULLQI",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 235000,
  "precio_mayor": 180000,
  "medidas_cm": "37 / 27 / 11",
  "colores": [],
  "notas": "Nueva colección.",
  "slogan": "",
  "material": "cuero 100%",
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/Qullki-Negro-Front.png",
  "fotos_color": {
   "bronce": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-bronce.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-negro.jpg",
   "azul petróleo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-azul-petroleo.jpg",
   "vinotinto": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-vinotinto.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-rojo.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-miel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QULLQI LONA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 210000,
  "precio_mayor": 155000,
  "medidas_cm": "37 / 27 / 11",
  "colores": [],
  "notas": "Versión en lona. Nueva colección.",
  "slogan": "",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/Qullki-Azul-Lona-Front.png",
  "fotos_color": {
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-lona-azul.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-lona-beige.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-lona-negro.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "MUNAY",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 280000,
  "precio_mayor": null,
  "medidas_cm": "41 / 29 / 13",
  "colores": [],
  "notas": "Nueva colección.",
  "slogan": "",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/04/Munay-Camel-Front.png",
  "fotos_color": {
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-cafe.jpg",
   "caramelo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-caramelo.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-camel.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-azul.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-miel.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-negro.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "ALVIN",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 275000,
  "precio_mayor": 210000,
  "medidas_cm": "44 / 30 / 15",
  "colores": [],
  "notas": "Una foto del catálogo muestra $265.000: confirmar.",
  "slogan": "Espacio incomparable y diseño exclusivo",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/10/ALVIN-VERDE-ENCERADO-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-negro.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-cafe.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-azul.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-camel.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-gris.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "ALVIN LONA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 255000,
  "precio_mayor": 195000,
  "medidas_cm": "44 / 30 / 15",
  "colores": [],
  "notas": "Mismo diseño de ALVIN, textura diferente.",
  "slogan": "",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/ALVIN-LONA-NEGRO-FRONT.png",
  "fotos_color": {
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-lona-azul.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-lona-negro.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-lona-gris.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "RAYMI",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 290000,
  "precio_mayor": 220000,
  "medidas_cm": "40 / 29 / 12",
  "colores": [],
  "notas": "Nueva colección.",
  "slogan": "Diseño y calidad incomparable",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/10/RAYMI2-NEGRO-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-negro.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-cafe.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-miel.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-verde.jpg",
   "terracota": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-terracota.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "HUAYNA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 275000,
  "precio_mayor": 220000,
  "medidas_cm": "40 / 29 / 12",
  "colores": [],
  "notas": "Nueva colección.",
  "slogan": "Compatible con cualquier estilo",
  "material": null,
  "colores_pendientes": true,
  "foto": null,
  "fotos_color": {
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-cafe.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-miel.jpg",
   "café 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-cafe2.jpg",
   "café 3": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-cafe3.jpg",
   "café placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-cafe-puntos.jpg",
   "negro babilla": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-negro-babilla.jpg",
   "miel 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/huayna-miel2.jpg"
  },
  "agotado": true,
  "colores_agotados": []
 },
 {
  "ref": "SUMAK",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 255000,
  "precio_mayor": 190000,
  "medidas_cm": "41 / 31 / 12",
  "colores": [],
  "notas": "",
  "slogan": "El complemento perfecto",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/07/SUMAK-NEGROLISO-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sumak-negro.jpg",
   "oro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sumak-oro.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sumak-azul.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sumak-miel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "WASI",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 260000,
  "precio_mayor": 195000,
  "medidas_cm": "42 / 30 / 14",
  "colores": [],
  "notas": "",
  "slogan": "Elegancia, comodidad y funcionalidad",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/07/WASI-NEGRO-FRONT.png",
  "fotos_color": {
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-azul.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-negro.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-cafe.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-miel.jpg",
   "azul petróleo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-azul-petroleo.jpg",
   "café encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-cafe-encerado.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QUARZO",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 245000,
  "precio_mayor": 185000,
  "medidas_cm": "40 / 29 / 11",
  "colores": [],
  "notas": "Nueva colección.",
  "slogan": "",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/04/QUARZO-M-E-C-PLACA-PUNTOS-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-negro.jpg",
   "verde militar": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-verde.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-cafe.jpg",
   "dorado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-dorado.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-miel.jpg",
   "café miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-cafe-miel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "DRIVE",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 245000,
  "precio_mayor": 185000,
  "medidas_cm": "38 / 27 / 11",
  "colores": [],
  "notas": "",
  "slogan": "El favorito de todos",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/11/DRIVE-TELA-CAFE-ENCERADO-FRONT.png",
  "fotos_color": {
   "bronce": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-bronce.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-miel.jpg",
   "negro-liso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-liso.jpg",
   "cafe-encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-cafe-encerado.jpg",
   "cafe-liso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-cafe-liso.jpg",
   "miel-puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-miel-puntos.jpg",
   "negro-puntos2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-puntos2.jpg",
   "negro-puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-puntos.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-azul.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-beige.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-rojo.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-verde.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-gris.jpg",
   "gris azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-gris-azul.jpg",
   "uva": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-uva.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QUILLA",
  "categoria": "morral de viaje",
  "linea": "morrales",
  "precio_detal": 275000,
  "precio_mayor": 210000,
  "medidas_cm": "40 / 29 / 12",
  "colores": [],
  "notas": "Interior de lona contramarcada.",
  "slogan": "El viaje merece un compañero de piel impecable",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/10/QUILLA2NEW-MIEL-FRONT.png",
  "fotos_color": {
   "cafe-miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-cafe-miel.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-cafe.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-beige.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-camel.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-miel.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-azul.jpg",
   "azul beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-azul-beige.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-negro.jpg",
   "negro gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-negro-gris.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "NINA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 205000,
  "precio_mayor": 165000,
  "medidas_cm": "34 / 26 / 10",
  "colores": [],
  "notas": "",
  "slogan": "Doble funcionalidad, diseño y versatilidad",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/NINA-MIEL-FRONT.png",
  "fotos_color": {
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-azul.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-miel.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-negro.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-beige.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-rojo.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "QARA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 185000,
  "precio_mayor": 145000,
  "medidas_cm": "31 / 25 / 10",
  "colores": [],
  "notas": "",
  "slogan": "Un clásico que vuelve y no decepciona",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/11/QARA-CAMEL-MIEL-FRONT.png",
  "fotos_color": {
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-rojo.jpg",
   "rojo-beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-rojo-beige.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-beige.jpg",
   "beige-miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-beige-miel.jpg",
   "miel-camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-miel-camel.jpg",
   "camel-miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-camel-miel.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-miel.jpg",
   "miel-beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-miel-beige.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-negro.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-cafe.jpg",
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-camel.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-verde.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "RUMI",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 185000,
  "precio_mayor": 145000,
  "medidas_cm": "33 / 30 / 10 (por confirmar)",
  "colores": [],
  "notas": "",
  "slogan": "Versátil y exclusivo",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/05/RUMI-BRONCE-FRONT.png",
  "fotos_color": {
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-beige.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-verde.jpg",
   "bronce": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-bronce.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-negro.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-cafe.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "ISA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 175000,
  "precio_mayor": 155000,
  "medidas_cm": "31 / 24 / 11",
  "colores": [],
  "notas": "",
  "slogan": "Estilo con cuero de la mejor calidad",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2025/10/Isa-Gif.gif",
  "fotos_color": {
   "blanco": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-blanco.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-beige.jpg",
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-cafe.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-miel.jpg",
   "vinotinto": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-vinotinto.jpg",
   "dorado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-dorado.jpg",
   "rojo oscuro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-rojo-oscuro.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "LIA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 180000,
  "precio_mayor": 150000,
  "medidas_cm": "29 / 25 / 10",
  "colores": [],
  "notas": "",
  "slogan": "Cada costura, una promesa de durabilidad y distinción",
  "material": null,
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2025/10/LIA-ROJO2-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lia-negro.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lia-azul.jpg",
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lia-rojo.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lia-miel.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "SÚA",
  "categoria": "bolso para caballero",
  "linea": "morrales",
  "precio_detal": 160000,
  "precio_mayor": 140000,
  "medidas_cm": null,
  "colores": [],
  "notas": "Cierre metálico y correa en reata.",
  "slogan": "Diseño moderno y funcional",
  "material": "cuero 100% genuino",
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/09/SUA-MIEL-ENCERADO-CLARO-FRONT.png",
  "fotos_color": {
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sua-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sua-miel.jpg",
   "miel encerado claro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/sua-miel-encerado.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 },
 {
  "ref": "MAKI",
  "categoria": "bolso para caballero",
  "linea": "morrales",
  "precio_detal": 165000,
  "precio_mayor": 140000,
  "medidas_cm": null,
  "colores": [],
  "notas": "Bolsillo trasero con cierre, principal e interno con cierre; cruzado o al hombro.",
  "slogan": "Diseño, comodidad y funcionalidad",
  "material": "cuero 100% genuino",
  "colores_pendientes": true,
  "foto": "https://intiqara.com/wp-content/uploads/2026/09/MAKI-MIEL-CANADIENSE-BABILLA-FRONT.png",
  "fotos_color": {
   "negro con puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-negro-puntos.jpg",
   "gris con puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-gris-puntos.jpg"
  },
  "agotado": false,
  "colores_agotados": []
 }
];
const MONEDA = "COP";

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

function findProduct(ref) {
  const r = normalize(ref);
  return CATALOG.find(p => normalize(p.ref) === r) || null;
}

// Colores que el bot puede ofrecer: los del catálogo menos los agotados en la tienda.
function coloresDisponibles(p) {
  return (p.colores || []).filter(c => !(p.colores_agotados || []).includes(c));
}

// Desempaqueta el body de Kapso: {input, execution_context, whatsapp_context} o body plano.
async function readBody(request) {
  const raw = await request.json().catch(() => null);
  if (raw == null || typeof raw !== "object") return { raw: null, body: null };
  return { raw, body: raw.input && typeof raw.input === "object" ? raw.input : raw };
}

function contextPhone(raw) {
  if (!raw) return "";
  return (raw.whatsapp_context && raw.whatsapp_context.conversation && raw.whatsapp_context.conversation.phone_number)
    || (raw.execution_context && raw.execution_context.context && raw.execution_context.context.phone_number) || "";
}

function cop(n) { return "$" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

// Valida y cotiza ítems contra el catálogo. Nunca inventa stock (el catálogo no lo tiene).
function quote(tipo, items) {
  if (tipo !== "detal" && tipo !== "mayor") return { status: 400, body: { error: "tipo_invalido", detail: "tipo debe ser 'detal' o 'mayor'" } };
  if (!Array.isArray(items) || !items.length) return { status: 400, body: { error: "items_requeridos" } };
  const lineas = [], invalidos = [];
  for (const it of items) {
    const p = findProduct(it && it.ref);
    const cantidad = parseInt(it && it.cantidad, 10);
    if (!p) { invalidos.push({ ref: it && it.ref, motivo: "referencia_no_existe" }); continue; }
    if (!(cantidad >= 1 && cantidad <= 500)) { invalidos.push({ ref: p.ref, motivo: "cantidad_invalida" }); continue; }
    if (p.agotado) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: "producto no disponible por el momento" }); continue; }
    let color = String((it && it.color) || "").trim();
    let colorPorConfirmar = false;
    if (p.colores && p.colores.length) {
      const c = normalize(color);
      const match = c && (p.colores.find(x => normalize(x) === c)
        || p.colores.find(x => normalize(x).includes(c) || c.includes(normalize(x))));
      if (!match) { invalidos.push({ ref: p.ref, motivo: color ? "color_no_disponible" : "color_requerido", colores_disponibles: coloresDisponibles(p) }); continue; }
      if ((p.colores_agotados || []).includes(match)) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: "producto no disponible por el momento", color: match }); continue; }
      color = match;
    } else {
      colorPorConfirmar = true; // morrales: colores sin cargar en el catálogo
    }
    let unit = p.precio_detal;
    if (tipo === "mayor") {
      if (p.precio_mayor == null) { invalidos.push({ ref: p.ref, motivo: "sin_precio_mayor", detalle: "Un asesor define el precio por mayor de esta referencia." }); continue; }
      unit = p.precio_mayor;
    }
    lineas.push({ id: p.ref, ref: p.ref, nombre: p.ref + " (" + p.categoria + ")", color, color_por_confirmar: colorPorConfirmar,
      cantidad, precio_unitario: unit, subtotal: unit * cantidad });
  }
  if (invalidos.length) return { status: 409, body: { error: "items_invalidos", invalid_items: invalidos, valid_items: lineas } };
  const total = lineas.reduce((s, l) => s + l.subtotal, 0);
  const unidades = lineas.reduce((s, l) => s + l.cantidad, 0);
  return { status: 200, body: {
    ok: true, tipo, moneda: MONEDA, lineas, unidades, total_productos: total, total_texto: cop(total),
    envio: "por confirmar con un asesor",
    requiere_asesor: tipo === "mayor",
    aviso: tipo === "mayor" ? "Precio por mayor según catálogo. Un asesor confirma el mínimo de unidades, disponibilidad y pago." : null,
  } };
}
// ---- fin común ----

const MEDIOS_DE_PAGO = [
  { medio: "Nequi", tipo: "transferencia", numeros: ["3165852506"], titular: "Franco Stiven Melo" },
  { medio: "Daviplata", tipo: "transferencia", numeros: ["3165852506"], titular: "Natalia Melo" },
  { medio: "Bancolombia (Ahorros)", tipo: "transferencia", numeros: ["91239005280"], titular: "Franco Stiven Melo" },
  { medio: "Llave Davivienda", tipo: "transferencia", numeros: ["@davi3166559737"], titular: "Nathalia Melo" },
  { medio: "Link de pago (tarjeta débito y crédito)", tipo: "enlace", instruccion: "Un asesor le envía el link de pago." },
  { medio: "Addi y Sistecredito", tipo: "enlace", instruccion: "Un asesor le envía el enlace de pago con Addi o Sistecredito." },
  { medio: "Contraentrega", tipo: "contraentrega", instruccion: "Debe enviar por anticipado $25.000 del valor del envío. El envío no está incluido en el valor de los productos." },
];

function cleanId(s) { return String(s || "").replace(/[^0-9A-Za-z]/g, "").toUpperCase(); }
function cleanPhone(s) { return String(s || "").replace(/\D/g, ""); }

async function upsertCustomer(env, c, phone) {
  const ident = cleanId(c.identification), ph = cleanPhone(phone);
  let id = null, matchedBy = null;
  if (ident) { id = await env.KV.get("cust:id:" + ident); if (id) matchedBy = "identification"; }
  if (!id && ph) { id = await env.KV.get("cust:phone:" + ph); if (id) matchedBy = "phone"; }
  const created = !id;
  if (created) id = crypto.randomUUID();
  const prev = created ? {} : (await env.KV.get("cust:" + id, { type: "json" })) || {};
  const rec = { ...prev, id, name: c.name || prev.name || "", identification: ident || prev.identification || "",
    phone: ph || prev.phone || "", email: c.email || prev.email || "", city: c.city || prev.city || "",
    shipping_address: c.address || prev.shipping_address || "", updated_at: new Date().toISOString(),
    created_at: prev.created_at || new Date().toISOString() };
  await env.KV.put("cust:" + id, JSON.stringify(rec));
  if (rec.identification) await env.KV.put("cust:id:" + rec.identification, id);
  if (rec.phone) await env.KV.put("cust:phone:" + rec.phone, id);
  return { customer_id: id, matched_by: matchedBy, created };
}

function orderNumber() {
  const d = new Date(Date.now() - 5 * 3600 * 1000); // hora Colombia
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, "");
  const rnd = crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase();
  return "IQ-" + ymd + "-" + rnd;
}

async function handler(request, env) {
  try {
    if (!env.KV) return Response.json({ error: "kv_no_disponible" }, { status: 500 });
    const { raw, body } = await readBody(request);
    if (!body) return Response.json({ error: "json_invalido" }, { status: 400 });
    const c = body.customer || {};
    const faltan = ["name", "identification", "city", "address"].filter(k => !String(c[k] || "").trim());
    if (faltan.length) return Response.json({ error: "datos_cliente_incompletos", faltan }, { status: 400 });

    const q = quote(body.tipo, body.items);
    if (q.status !== 200) return Response.json(q.body, { status: q.status });

    const phone = c.phone || contextPhone(raw);
    const cust = await upsertCustomer(env, c, phone);
    const number = orderNumber();
    const order = {
      id: number, number, status: "pendiente_pago_y_confirmacion",
      created_at: new Date().toISOString(),
      customer_id: cust.customer_id,
      customer: { name: c.name, identification: c.identification, phone, city: c.city, address: c.address },
      whatsapp: contextPhone(raw),
      ...q.body, ok: undefined,
      payment_method_hint: body.payment_method_hint || "",
      notes: body.notes || "",
    };
    await env.KV.put("order:" + number, JSON.stringify(order));
    const idx = (await env.KV.get("orders:index", { type: "json" })) || [];
    idx.unshift(number); await env.KV.put("orders:index", JSON.stringify(idx.slice(0, 1000)));

    return Response.json({
      order_id: number, number, customer_id: cust.customer_id, customer_matched_by: cust.matched_by, customer_created: cust.created, total: q.body.total_productos, total_texto: q.body.total_texto, currency: MONEDA,
      lineas: q.body.lineas, envio: q.body.envio, requiere_asesor: q.body.requiere_asesor,
      status: order.status, public_url: null, payment_link: null,
      medios_de_pago: MEDIOS_DE_PAGO,
      instrucciones_pago: "Transferir el valor de los productos a uno de los medios de pago y enviar el comprobante por este chat. El costo de envío lo confirma un asesor.",
    }, { status: 201 });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
