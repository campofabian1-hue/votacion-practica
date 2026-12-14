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
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-negro.jpg",
   "celeste": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-azul-claro.jpg",
   "verde acid lime": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kirel-lima.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "blanco",
     "variation_id": 3662,
     "disponible": true
    },
    {
     "color": "celeste",
     "variation_id": 3663,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 3664,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3665,
     "disponible": true
    },
    {
     "color": "verde acid lime",
     "variation_id": 3666,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-rojo.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/yurak-cafe.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "beige",
     "variation_id": 4021,
     "disponible": true
    },
    {
     "color": "cafe",
     "variation_id": 4022,
     "disponible": true
    },
    {
     "color": "mostaza",
     "variation_id": 4023,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 4024,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 4025,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "plateado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-plateado.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-cobre.jpg",
   "bronce": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-cobre.jpg",
   "cafe encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-cafe-oscuro.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-rojo.jpg",
   "plata": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/killary-plateado.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "beige",
     "variation_id": 4028,
     "disponible": true
    },
    {
     "color": "bronce",
     "variation_id": 4029,
     "disponible": true
    },
    {
     "color": "cafe encerado",
     "variation_id": 4030,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 4031,
     "disponible": true
    },
    {
     "color": "plata",
     "variation_id": 4032,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 4033,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanti-camel.jpg",
   "rojo encerado e flores": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-rojo-encerado.jpg",
   "beige e mariposas": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-beige-mariposas.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanti-camel.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/shanty-verde.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "rojo encerado e flores",
     "variation_id": 3005,
     "disponible": true
    },
    {
     "color": "beige e mariposas",
     "variation_id": 2935,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 2937,
     "disponible": true
    },
    {
     "color": "miel e flores",
     "variation_id": 2938,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 2943,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "verde menta": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-verde-menta.jpg",
   "rojo encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-rojo.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/primavera-verde-menta.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "rojo encerado",
     "variation_id": 2963,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 2964,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 2966,
     "disponible": true
    },
    {
     "color": "metalizado",
     "variation_id": 2967,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-miel.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/tika-miel.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "beige",
     "variation_id": 3480,
     "disponible": true
    },
    {
     "color": "naranja",
     "variation_id": 3481,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 3482,
     "disponible": true
    },
    {
     "color": "camel",
     "variation_id": 2201,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 2202,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 2203,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "camel con taupe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/inti-camel-taupe.jpg",
   "miel camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/inti-camel-taupe.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "miel camel",
     "variation_id": 2853,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 2327,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "vino": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-vino.jpg",
   "cafe d 1": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-cafe.jpg",
   "cafe d 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-cafe.jpg",
   "gris d 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-gris.jpg",
   "negro d 1": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-negro.jpg",
   "negro d 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-negro.jpg",
   "negro d 3": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-negro.jpg",
   "negro d 5": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-negro.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-verde-menta.jpg",
   "vinotinto": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qori-vino.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "cafe d 1",
     "variation_id": 3495,
     "disponible": true
    },
    {
     "color": "cafe d 2",
     "variation_id": 3496,
     "disponible": true
    },
    {
     "color": "gris d 2",
     "variation_id": 3501,
     "disponible": true
    },
    {
     "color": "negro d 1",
     "variation_id": 3502,
     "disponible": true
    },
    {
     "color": "negro d 2",
     "variation_id": 3503,
     "disponible": true
    },
    {
     "color": "negro d 3",
     "variation_id": 3504,
     "disponible": true
    },
    {
     "color": "negro d 5",
     "variation_id": 3505,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 3507,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 2854,
     "disponible": true
    },
    {
     "color": "vinotinto",
     "variation_id": 2855,
     "disponible": true
    },
    {
     "color": "negro d 5",
     "variation_id": 3506,
     "disponible": false
    }
   ]
  },
  "agotado": false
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
  "sitio": {
   "colores": [
    {
     "color": "rojo",
     "variation_id": 2434,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-rojo.jpg",
   "nude": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/candy-negro.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "nude",
     "variation_id": 2554,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 2555,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "vino perforado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-vino-perforado.jpg",
   "celeste": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/kitty-azul-agua.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "celeste",
     "variation_id": 3041,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 3044,
     "disponible": false
    }
   ]
  },
  "agotado": false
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
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-negro.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-azul-marino.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-cafe.jpg",
   "camel cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-camel.jpg",
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/neceser-verde-militar.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 4254,
     "disponible": true
    },
    {
     "color": "cafe",
     "variation_id": 4255,
     "disponible": true
    },
    {
     "color": "camel",
     "variation_id": 4256,
     "disponible": true
    },
    {
     "color": "camel cafe",
     "variation_id": 4257,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 4258,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 4259,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 4260,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "vino": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-vino.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-azul-acero.jpg",
   "celeste": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-azul-acero.jpg",
   "chocolate": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-cafe.jpg",
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-gris-verdoso.jpg",
   "palo de rosa": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-rosado.jpg",
   "vinotinto": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/cosmetiquera-vino.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 2951,
     "disponible": false
    },
    {
     "color": "beige",
     "variation_id": 2952,
     "disponible": true
    },
    {
     "color": "celeste",
     "variation_id": 2953,
     "disponible": true
    },
    {
     "color": "chocolate",
     "variation_id": 2954,
     "disponible": true
    },
    {
     "color": "gris",
     "variation_id": 2955,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 2956,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 2957,
     "disponible": true
    },
    {
     "color": "palo de rosa",
     "variation_id": 2958,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 2959,
     "disponible": true
    },
    {
     "color": "vinotinto",
     "variation_id": 2960,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "azul marino liso": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-azul-marino-liso.jpg",
   "azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-azul-marino-liso.jpg",
   "blanco e figuras": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-blanco-osos-cafe.jpg",
   "blanco e osos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-blanco-osos-cafe.jpg",
   "oro rosa e figuras": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-liso.jpg",
   "rosa": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-liso.jpg",
   "rosa e figuras": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/lover-rosado-liso.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 3349,
     "disponible": true
    },
    {
     "color": "blanco e figuras",
     "variation_id": 3352,
     "disponible": true
    },
    {
     "color": "blanco e osos",
     "variation_id": 3353,
     "disponible": true
    },
    {
     "color": "oro rosa e figuras",
     "variation_id": 3359,
     "disponible": true
    },
    {
     "color": "rosa",
     "variation_id": 3361,
     "disponible": true
    },
    {
     "color": "rosa e figuras",
     "variation_id": 3362,
     "disponible": false
    }
   ]
  },
  "agotado": false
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
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-miel.jpg",
   "azul petroleo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qullqi-azul-petroleo.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul petroleo",
     "variation_id": 3479,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3472,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 3476,
     "disponible": true
    },
    {
     "color": "beige",
     "variation_id": 3477,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3478,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-negro.jpg",
   "cafe encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-cafe.jpg",
   "miel encerado claro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/munay-miel.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 3612,
     "disponible": true
    },
    {
     "color": "camel",
     "variation_id": 3614,
     "disponible": true
    },
    {
     "color": "cafe encerado",
     "variation_id": 3615,
     "disponible": true
    },
    {
     "color": "miel encerado claro",
     "variation_id": 3616,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3617,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-gris.jpg",
   "azul encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-azul.jpg",
   "azul petroleo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-azul.jpg",
   "beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-negro.jpg",
   "miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/alvin-camel.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "verde encerado",
     "variation_id": 4210,
     "disponible": true
    },
    {
     "color": "azul encerado",
     "variation_id": 4211,
     "disponible": true
    },
    {
     "color": "azul petroleo",
     "variation_id": 3930,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3932,
     "disponible": true
    },
    {
     "color": "rojo encerado",
     "variation_id": 3933,
     "disponible": true
    },
    {
     "color": "beige",
     "variation_id": 2772,
     "disponible": true
    },
    {
     "color": "azul",
     "variation_id": 2771,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 2775,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 3189,
     "disponible": true
    },
    {
     "color": "gris",
     "variation_id": 3190,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3191,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "terracota": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-terracota.jpg",
   "verde encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-verde.jpg",
   "miel encerado claro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/raymi-miel.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "negro",
     "variation_id": 4212,
     "disponible": true
    },
    {
     "color": "verde encerado",
     "variation_id": 4213,
     "disponible": true
    },
    {
     "color": "vino grabado mariposas 2",
     "variation_id": 4214,
     "disponible": true
    },
    {
     "color": "mostaza",
     "variation_id": 4058,
     "disponible": true
    },
    {
     "color": "miel encerado claro",
     "variation_id": 3758,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
  "sitio": null,
  "agotado": true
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
  "sitio": {
   "colores": [
    {
     "color": "miel placa puntos",
     "variation_id": 3952,
     "disponible": true
    },
    {
     "color": "mostaza",
     "variation_id": 3939,
     "disponible": true
    },
    {
     "color": "azul",
     "variation_id": 3936,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3940,
     "disponible": false
    },
    {
     "color": "rojo encerado",
     "variation_id": 3941,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "café encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-cafe-encerado.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/wasi-cafe.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "azul",
     "variation_id": 3978,
     "disponible": true
    },
    {
     "color": "cafe",
     "variation_id": 3980,
     "disponible": false
    },
    {
     "color": "miel",
     "variation_id": 3982,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "café miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-cafe-miel.jpg",
   "negro placa babilla": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quarzo-negro.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "negro",
     "variation_id": 3628,
     "disponible": false
    },
    {
     "color": "negro placa babilla",
     "variation_id": 3629,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "uva": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-uva.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-cafe-liso.jpg",
   "cafe encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-cafe-encerado.jpg",
   "miel placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-miel-puntos.jpg",
   "negro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-liso.jpg",
   "negro 2": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-liso.jpg",
   "negro placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/drive-negro-puntos2.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "bronce",
     "variation_id": 4404,
     "disponible": true
    },
    {
     "color": "cafe",
     "variation_id": 4405,
     "disponible": true
    },
    {
     "color": "cafe encerado",
     "variation_id": 4406,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 4407,
     "disponible": true
    },
    {
     "color": "miel placa puntos",
     "variation_id": 4408,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 4409,
     "disponible": true
    },
    {
     "color": "negro 2",
     "variation_id": 4410,
     "disponible": true
    },
    {
     "color": "negro placa puntos",
     "variation_id": 4411,
     "disponible": true
    },
    {
     "color": "azul",
     "variation_id": 3711,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "negro gris": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-negro-gris.jpg",
   "miel cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-cafe-miel.jpg",
   "camel azul": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-camel.jpg",
   "cafe miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-cafe-miel.jpg",
   "azul camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/quilla-camel.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "miel cafe",
     "variation_id": 4217,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 4218,
     "disponible": true
    },
    {
     "color": "camel azul",
     "variation_id": 4220,
     "disponible": true
    },
    {
     "color": "camel",
     "variation_id": 4221,
     "disponible": true
    },
    {
     "color": "cafe miel",
     "variation_id": 4222,
     "disponible": true
    },
    {
     "color": "cafe",
     "variation_id": 4223,
     "disponible": true
    },
    {
     "color": "azul camel",
     "variation_id": 4225,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 2745,
     "disponible": true
    },
    {
     "color": "vinotinto",
     "variation_id": 2748,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "rojo": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-rojo.jpg",
   "rojo grabado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-rojo.jpg",
   "beige grabado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-beige.jpg",
   "negro placa babilla": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/nina-negro.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "rojo",
     "variation_id": 3196,
     "disponible": true
    },
    {
     "color": "rojo grabado",
     "variation_id": 3194,
     "disponible": true
    },
    {
     "color": "beige grabado",
     "variation_id": 3195,
     "disponible": true
    },
    {
     "color": "azul",
     "variation_id": 3182,
     "disponible": true
    },
    {
     "color": "beige",
     "variation_id": 3183,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 3184,
     "disponible": true
    },
    {
     "color": "miel placa puntos",
     "variation_id": 3185,
     "disponible": false
    },
    {
     "color": "negro",
     "variation_id": 3186,
     "disponible": true
    },
    {
     "color": "negro placa babilla",
     "variation_id": 3187,
     "disponible": false
    }
   ]
  },
  "agotado": false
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
   "verde": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-verde.jpg",
   "beige miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-beige-miel.jpg",
   "camel miel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-miel-camel.jpg",
   "miel beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-beige-miel.jpg",
   "miel camel": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-miel-camel.jpg",
   "rojo beige": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/qara-rojo-beige.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "beige",
     "variation_id": 4300,
     "disponible": false
    },
    {
     "color": "beige miel",
     "variation_id": 4301,
     "disponible": true
    },
    {
     "color": "camel miel",
     "variation_id": 4302,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 4303,
     "disponible": true
    },
    {
     "color": "miel beige",
     "variation_id": 4304,
     "disponible": true
    },
    {
     "color": "miel camel",
     "variation_id": 4305,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 4306,
     "disponible": true
    },
    {
     "color": "rojo beige",
     "variation_id": 4307,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 2806,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 2807,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "café": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-cafe.jpg",
   "cafe": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/rumi-cafe.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "cafe",
     "variation_id": 3708,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 3709,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 3710,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "rojo oscuro": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-rojo-oscuro.jpg",
   "blanco flor": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-blanco.jpg",
   "blanco patron": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-blanco.jpg",
   "negro encerado": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-negro.jpg",
   "negro placa babilla": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/isa-negro.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "beige",
     "variation_id": 2797,
     "disponible": true
    },
    {
     "color": "blanco flor",
     "variation_id": 2798,
     "disponible": true
    },
    {
     "color": "blanco patron",
     "variation_id": 2799,
     "disponible": true
    },
    {
     "color": "negro encerado",
     "variation_id": 2802,
     "disponible": true
    },
    {
     "color": "negro placa babilla",
     "variation_id": 2803,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
  "sitio": {
   "colores": [
    {
     "color": "negro",
     "variation_id": 2189,
     "disponible": true
    },
    {
     "color": "azul",
     "variation_id": 2187,
     "disponible": true
    },
    {
     "color": "rojo",
     "variation_id": 2190,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
  "sitio": {
   "colores": [
    {
     "color": "miel",
     "variation_id": 4104,
     "disponible": true
    },
    {
     "color": "miel encerado claro",
     "variation_id": 4105,
     "disponible": true
    },
    {
     "color": "negro",
     "variation_id": 4106,
     "disponible": true
    }
   ]
  },
  "agotado": false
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
   "gris con puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-gris-puntos.jpg",
   "miel encerado claro puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-negro-puntos.jpg",
   "gris placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-gris-puntos.jpg",
   "miel placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-gris-puntos.jpg",
   "negro placa babilla": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-negro-puntos.jpg",
   "negro placa puntos": "https://raw.githubusercontent.com/campofabian1-hue/votacion-practica/8c5043e9cda9f94281529907de88e181aa082c69/intiqara-chatbot/assets/fotos-color/maki-negro-puntos.jpg"
  },
  "sitio": {
   "colores": [
    {
     "color": "miel encerado claro puntos",
     "variation_id": 4115,
     "disponible": true
    },
    {
     "color": "gris placa puntos",
     "variation_id": 4107,
     "disponible": true
    },
    {
     "color": "miel encerado claro babilla",
     "variation_id": 4108,
     "disponible": true
    },
    {
     "color": "miel placa babilla",
     "variation_id": 4109,
     "disponible": true
    },
    {
     "color": "miel placa puntos",
     "variation_id": 4110,
     "disponible": true
    },
    {
     "color": "negro placa babilla",
     "variation_id": 4111,
     "disponible": true
    },
    {
     "color": "negro placa puntos",
     "variation_id": 4112,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "CORREA DAMA INTIQARA",
  "categoria": "Accesorios",
  "linea": "",
  "precio_detal": 80000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/11/DAMA-CORREA-Diseno-sin-titulo.gif",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "cafe",
     "variation_id": 2595,
     "disponible": true
    },
    {
     "color": "miel",
     "variation_id": 2596,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "CORREA INTIQARA",
  "categoria": "Accesorios",
  "linea": "",
  "precio_detal": 80000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/09/CORREAS-HOMBRE-Diseno-sin-titulo.gif",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "miel",
     "variation_id": 1516,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "KANTU",
  "categoria": "Bolsos",
  "linea": "",
  "precio_detal": 148000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/10/COOKED-NEGRO-1.png",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "negro c rombos",
     "variation_id": 2282,
     "disponible": false
    },
    {
     "color": "negro c flor",
     "variation_id": 2283,
     "disponible": true
    },
    {
     "color": "verde",
     "variation_id": 2284,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "PORTACELULAR",
  "categoria": "Accesorios",
  "linea": "",
  "precio_detal": 55000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/ACCESORIO-PORTACELULAR-1-MORADO-POST.png",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "fucsia",
     "variation_id": 3332,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "PORTACELULAR BROCHE",
  "categoria": "Accesorios",
  "linea": "",
  "precio_detal": 55000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/03/ACCESORIO-PORTACELULAR-2-MORADO-FRONT.png",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "fucsia",
     "variation_id": 3343,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "WAYRA",
  "categoria": "Bolsos",
  "linea": "",
  "precio_detal": 170000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2025/11/WAYRA-CAFE-FRONT-NEW.png",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "marron",
     "variation_id": 2582,
     "disponible": true
    }
   ]
  },
  "agotado": false
 },
 {
  "ref": "YAKU",
  "categoria": "Morrales",
  "linea": "",
  "precio_detal": 195000,
  "precio_mayor": null,
  "medidas_cm": null,
  "colores": [],
  "notas": "",
  "slogan": "",
  "material": "",
  "colores_pendientes": false,
  "foto": "https://intiqara.com/wp-content/uploads/2026/04/Yaku-Bronce-Placa-Puntos-Front.png",
  "fotos_color": {},
  "sitio": {
   "colores": [
    {
     "color": "bronce placa puntos",
     "variation_id": 3635,
     "disponible": false
    },
    {
     "color": "cafe placa babilla",
     "variation_id": 3636,
     "disponible": false
    },
    {
     "color": "negro placa babilla",
     "variation_id": 3639,
     "disponible": true
    },
    {
     "color": "vino grabado",
     "variation_id": 3640,
     "disponible": true
    }
   ]
  },
  "agotado": false
 }
];
const MONEDA = "COP";
const TIENDA = "https://intiqara.com";
const MSG_NO_DISPONIBLE = "producto no disponible por el momento";

function normalize(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s\-\/]/g, " ").replace(/\s+/g, " ").trim();
}

function findProduct(ref) {
  const r = normalize(ref);
  return CATALOG.find(p => normalize(p.ref) === r) || null;
}

// Colores que el bot puede ofrecer: solo los que la tienda muestra disponibles (según la última sincronización).
function coloresDisponibles(p) {
  if (!p.sitio) return [];
  return p.sitio.colores.filter(c => c.disponible).map(c => c.color);
}

// Consulta en vivo la variación en la tienda. Si la tienda no responde, se considera NO disponible.
async function stockEnVivo(variationId) {
  try {
    const r = await fetch(`${TIENDA}/wp-json/wc/store/v1/products/${variationId}`, { headers: { Accept: "application/json" } });
    if (!r.ok) return { ok: false };
    const d = await r.json();
    const texto = (d && d.stock_availability && d.stock_availability.text) || "";
    const m = /(\d+)/.exec(texto);
    return { ok: true, disponible: !!(d && d.is_in_stock), cantidad: m ? parseInt(m[1], 10) : null };
  } catch (e) {
    return { ok: false };
  }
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

// Valida y cotiza ítems. Disponibilidad: la tienda, consultada en vivo en cada cotización y en cada pedido.
async function quote(tipo, items) {
  if (tipo !== "detal" && tipo !== "mayor") return { status: 400, body: { error: "tipo_invalido", detail: "tipo debe ser 'detal' o 'mayor'" } };
  if (!Array.isArray(items) || !items.length) return { status: 400, body: { error: "items_requeridos" } };
  const lineas = [], invalidos = [];
  for (const it of items) {
    const p = findProduct(it && it.ref);
    const cantidad = parseInt(it && it.cantidad, 10);
    if (!p) { invalidos.push({ ref: it && it.ref, motivo: "referencia_no_existe" }); continue; }
    if (!(cantidad >= 1 && cantidad <= 500)) { invalidos.push({ ref: p.ref, motivo: "cantidad_invalida" }); continue; }
    if (!p.sitio || p.agotado) { invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: MSG_NO_DISPONIBLE }); continue; }
    const pedido = String((it && it.color) || "").trim();
    if (!pedido) { invalidos.push({ ref: p.ref, motivo: "color_requerido", colores_disponibles: coloresDisponibles(p) }); continue; }
    const c = normalize(pedido);
    const variante = p.sitio.colores.find(x => normalize(x.color) === c);
    if (!variante) { invalidos.push({ ref: p.ref, motivo: "color_no_disponible", colores_disponibles: coloresDisponibles(p) }); continue; }
    // Validación en vivo: la tienda manda sobre la última sincronización.
    const vivo = await stockEnVivo(variante.variation_id);
    const hay = vivo.ok && vivo.disponible && (vivo.cantidad === null || vivo.cantidad >= cantidad);
    if (!hay) {
      invalidos.push({ ref: p.ref, motivo: "producto_no_disponible", mensaje: MSG_NO_DISPONIBLE, color: variante.color });
      continue;
    }
    let unit = p.precio_detal;
    if (tipo === "mayor") {
      if (p.precio_mayor == null) { invalidos.push({ ref: p.ref, motivo: "sin_precio_mayor", detalle: "Un asesor define el precio por mayor de esta referencia." }); continue; }
      unit = p.precio_mayor;
    }
    lineas.push({ id: p.ref, ref: p.ref, nombre: p.ref + " (" + p.categoria + ")", color: variante.color, color_por_confirmar: false,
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

    const q = await quote(body.tipo, body.items);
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
