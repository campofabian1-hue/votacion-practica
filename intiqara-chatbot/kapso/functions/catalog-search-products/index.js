// catalog-search-products — IntiQara
// Kapso Function (Cloudflare Worker). Sin `export`: Kapso invoca handler(request, env).
// El catálogo está embebido (fuente de verdad: data/catalogo.json -> tools/build_search_function.py).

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

const MAX_LIMIT = 30; // tope defensivo (mismo criterio que con Alegra)
const DEFAULT_LIMIT = 8;

const STOPWORDS = new Set(["busco","quiero","necesito","un","una","unos","unas","el","la","los","las","de","del","para",
  "que","con","y","o","en","me","mi","por","favor","algo","tienen","hay","color","modelo","bolso","bolsos"]);

// Grupos de sinónimos del dominio (todo normalizado: minúsculas, sin acentos).
const SYNONYM_GROUPS = [
  ["tote","shopper"],
  ["bandolera","crossbody","messenger","cruzado","cruzada","manos libres","manoslibres"],
  ["riñonera","waist bag","belt bag","canguro","rinonera"],
  ["mochila","backpack","morral"],
  ["cartera","wallet","billetera","monedero"],
  ["cosmetiquera","neceser","cosmetic bag","necesser"],
  ["cuero","piel","leather","genuino"],
  ["sintetico","eco-cuero","ecocuero","pu"],
  ["lona","canvas"],
  ["negro","black"],
  ["cafe","marron","brown","moka","chocolate"],
  ["rojo","red","coral"],
  ["azul","blue","marino"],
  ["blanco","white"],
  ["camel","cognac","caramelo"],
  ["verde","green","menta","militar"],
  ["gris","gray","grey","plateado"],
  ["rosado","rosa","pink"],
  ["amarillo","yellow","mostaza"],
  ["beige","crema","arena","topo","taupe"],
  ["hombre","caballero"],
  ["viaje","travel","maleta"],
];

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

const GROUPS = SYNONYM_GROUPS.map(g => g.map(normalize));

function expandTerm(term) {
  const t = normalize(term);
  const out = new Set([t]);
  for (const g of GROUPS) if (g.includes(t)) g.forEach(x => out.add(x));
  return [...out];
}

// Une las frases de varias palabras ("manos libres") antes de tokenizar.
function tokenize(query) {
  let q = normalize(query);
  const phrases = [];
  for (const g of GROUPS) for (const s of g) if (s.includes(" ") && q.includes(s)) { phrases.push(s); q = q.replace(s, " "); }
  const words = q.split(" ").filter(w => w && !STOPWORDS.has(w));
  return [...phrases, ...words];
}

function haystack(p) {
  return normalize([p.ref, p.categoria, p.linea, p.notas, p.slogan, p.material, (p.colores || []).join(" ")].join(" "));
}

function hasWord(hay, term) {
  // coincidencia por palabra completa (evita que "pu" case dentro de "pulsera")
  const re = new RegExp("(^|[^a-z0-9])" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)");
  return re.test(hay);
}

function toProduct(p) {
  return {
    id: p.ref,
    name: p.ref + " (" + p.categoria + ")",
    reference: p.ref,
    price: p.precio_detal,
    price_wholesale: p.precio_mayor, // null = el catálogo no trae precio por mayor
    currency: "COP",
    in_stock: !p.agotado, // según la tienda intiqara.com; nunca se envían cantidades
    color: (p.colores || []).filter(c => !(p.colores_agotados || []).includes(c)), // sin colores agotados
    colors_pending: !!p.colores_pendientes,
    material: p.material,
    dimensions_cm: p.medidas_cm,
    description: [p.slogan, p.notas].filter(Boolean).join(". "),
    image_url: p.foto || null, // foto principal en intiqara.com (HTTPS)
    fotos_por_color: p.fotos_color || {}, // foto frontal por color, cuando existe
  };
}

function search(query, limit, includeOutOfStock) {
  const cap = Math.min(Math.max(parseInt(limit, 10) || DEFAULT_LIMIT, 1), MAX_LIMIT);
  const phrase = normalize(query);
  const tokens = tokenize(query);
  let scored = [];

  for (const p of CATALOG) {
    const hay = haystack(p);
    let score = 0;
    if (phrase && hay.includes(phrase)) score += 100; // frase literal
    let matched = 0;
    for (const tok of tokens) {
      if (expandTerm(tok).some(v => hasWord(hay, v))) matched++;
    }
    score += matched * 10;
    if (tokens.length && matched === tokens.length) score += 5; // cumple todas las palabras
    if (score > 0) scored.push({ p, score, matched });
  }
  if (!tokens.length && !phrase) scored = CATALOG.map(p => ({ p, score: 1, matched: 0 }));

  scored.sort((a, b) => b.score - a.score || a.p.precio_detal - b.p.precio_detal);
  const all = scored.map(s => toProduct(s.p));
  const inStock = all.filter(x => x.in_stock !== false);
  const out = all.filter(x => x.in_stock === false);
  const visible = includeOutOfStock ? all : inStock;
  return {
    count: Math.min(visible.length, cap),
    products: visible.slice(0, cap),
    total_matches: all.length,
    in_stock_count: inStock.length,
    out_of_stock_count: out.length,
  };
}

async function handler(request, env) {
  let raw;
  try { raw = await request.json(); } catch (e) {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }
  const body = raw && raw.input ? raw.input : raw; // Kapso envuelve en {input, execution_context}
  if (!body || typeof body.query !== "string" || !body.query.trim()) {
    return Response.json({ error: "query_required" }, { status: 400 });
  }
  try {
    return Response.json(search(body.query, body.limit, !!body.include_out_of_stock), { status: 200 });
  } catch (e) {
    return Response.json({ error: "internal_error", message: String(e && e.message || e) }, { status: 500 });
  }
}
