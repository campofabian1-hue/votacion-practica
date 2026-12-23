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
  "precio_detal": 148000,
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
  "descripcion_tienda": "Bolso Kirel Alto 14 cm Ancho 27cm Fuelle 8 cm Bolso pequeño de estilo juvenil, con correas ajustables y cierre metálico. Compacto pero funcional, ofrece el espacio ideal para llevar tus esenciales de forma organizada.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "El Bolso Ejecutivo Yurak está elaborado en cuero genuino 100% garantizado, diseñado para brindar comodidad, organización y un estilo ejecutivo. Cuenta con un compartimento principal con espacio para un portátil de hasta 14 pulgadas y un compartimento independiente para mantenerlo protegido. Además, incorpora múltiples bolsillos que permiten llevar documentos, agenda, celular y accesorios bien organizados. Sus cremalleras metálicas ofrecen mayor durabilidad, mientras que su diseño permite llevarlo cómodamente al hombro, siendo el aliado ideal para el trabajo, la oficina o la universidad. ✅️ Medidas – Ancho: 40 cm – Alto: 25 cm – Fondo: 13 cm",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "El Bolso Killary está elaborado en cuero genuino 100% garantizado, con un diseño compacto, elegante y funcional, ideal para fiestas, reuniones o para complementar tus looks del día a día. Cuenta con un compartimento principal y bolsillos que permiten llevar el celular, billetera, llaves y otros accesorios de forma organizada. Incorpora cremallera metálica de alta resistencia y una correa con hebillas graduables, para llevarlo cómodamente al hombro según tu preferencia. Medidas: – Ancho: 26 cm – Alto: 18 cm – Fondo: 9 cm",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​Material Exterior: Cuero 100% Genuino ​Dimensiones : Largo 28 cm / Ancho 9,5 cm/ Alto 23 cm ​Modos de Uso: Bolso de mano y Bolso cruzado (incluye accesorio de correa en cuero) ​Compartimentos y Bolsillos: ​1 Compartimiento principal con cierre ​2 Bolsillos frontales con cierre ​2 Bolsillos internos con cierre ​1 Bolsillo posterior con cierre ​Correa: Accesorio de correa en cuero (para uso cruzado/hombro) ​Herrajes: Níquel de alta calidad ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia “Descubre la máxima expresión de versatilidad elegante con el Bolso SHANTI de IntiQara. Diseñado para la mujer moderna y dinámica, el SHANTI te permite transicionar sin esfuerzo de un bolso de mano sofisticado a un cómodo bolso cruzado (crossbody), simplemente añadiendo su accesorio de correa. Es el compañero perfecto para el trabajo, salidas especiales o cualquier ocasión que exija funcionalidad y estilo impecable.”",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Material Exterior: Cuero 100% genuino Dimensiones: Alto 20 cm / Largo 20.5 cm / Ancho 13 cm 1 compartimiento principal con cierre 1 bolsillo interno con cierre 1 bolsillo posterior con cierre Correa ajustable con eslabones de colores Herrajes: Metálicos con acabado brush Capacidad: ideal para uso diario, esenciales personales Manufactura: Artesanal ¨Bolso Primavera de IntiQara: La sofisticación se encuentra con la funcionalidad en este diseño atemporal de cuero genuino, perfecto para iluminar tu estilo diario¨ Diseñado para la mujer moderna que busca accesorio versátil y refinado, este bolso es ideal para cualquier ocasión, añadiendo un toque de distinción de a tu atuendo, desde la oficina hasta tusa salidas de fin de semana.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino ​Dimensiones : Largo 20 cm, Ancho 5,5 cm, Alto 16 cm ​Características de Cierre: Cierre principal de cremallera (en el compartimiento principal) ​Cierre Adicional: Tapa con broche de imán ​1 Bolsillo posterior con cierre ​Modo de Uso: Bolso de hombro o cruzado ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, ​”El Bolso TIKA de IntiQara es la definición de la funcionalidad elegante en formato reducido. Este accesorio ha sido creado para esas ocasiones en las que se necesita ligereza y estilo, pero sin comprometer la seguridad de las pertenencias. Su diseño limpio y la calidad de su cuero lo convierten en el complemento perfecto para cualquier atuendo, añadiendo un toque de distinción y practicidad.”",
  "agotado": false,
  "para_portatil": false
 },
 {
  "ref": "INTI",
  "categoria": "manos libres",
  "linea": "bolsos",
  "precio_detal": 150000,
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino ​Dimensiones : Alto 20 cm / Largo 19 cm / Ancho 9 cm ​Modos de Uso: Mini Morral y Manos Libres/Bolso Cruzado ​Compartimentos y Bolsillos: ​2 Compartimientos principales con cierre ​1 Bolsillo interno con cierre (dentro de uno de los compartimientos) ​1 Bolsillo posterior ​Correas: En cuero, ajustables y convertibles ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia Conoce el Mini Morral INTI de IntiQara, la solución perfecta para llevar solo lo esencial con la máxima versatilidad y estilo. Este bolso se caracteriza por su diseño inteligente y convertible: puedes usarlo como un cómodo mini morral para mantener las manos libres, o transformarlo rápidamente en un práctico manos libres cruzado (crossbody), adaptándose a tus necesidades con un simple ajuste.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino ​Dimensiones: ​Alto: 15 cm/​Largo: 21 cm/​Ancho: 6 cm ​2 Compartimientos principales con cierre ​1 Bolsillo posterior con cierre ​Correa: Tejida, para uso de hombro o cruzado ​Herrajes: Color dorado de alta calidad ​Modo de Uso: Bolso de hombro o cruzado ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia “El QORI se distingue por su correa tejida, un detalle que añade textura y modernidad, permitiendo un uso cómodo en modo hombro o cruzado. Además, para mayor seguridad y discreción, incorpora un bolsillo posterior con cierre, ideal para guardar aquellos artículos a los que necesitas acceder rápidamente, como el teléfono o las tarjetas de crédito.”",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Doble compartimiento con cierre 1 bolsillo frontal con cierre 1 bolsillo interno con cierre Doble funcionalidad Llévalo como canguro y bolso cruzado",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Dimensiones: Alto 18 cm / Largo 24 cm / Ancho 6 cm 2 compartimientos principales con cierre 1 bolsillo posterior con cierre 1 asa de mano superior 1 correa ajustable y removible para uso bandolera/cruzado Herrajes: Metálicos de alta calidad con acabado dorado Capacidad: Ideal para documentos , celular y esenciales diarios Manufactura Artesanal ¨Presentamos el bolso de Mano/Bandolera “Candy”, una pieza diseñada para complementar tu estilo profesional y personal con una elegancia innegable y una funcionalidad superior. Este bolso es la declaración perfecta de sofisticación para quienes valoran la calidad, el diseño y la practicidad en su día día.¨",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Lleva tus esenciales siempre organizados, estés en casa o de viaje. Nuestro neceser en cuero es ideal para guardar tus artículos de aseo personal, productos de cuidado diario y pequeños accesorios dentro de tu maleta o morral. Su diseño práctico te permite mantener tus pertenencias organizadas y tenerlas a la mano cuando las necesites. Además, su acabado en cuero aporta un estilo clásico y versátil que te acompañará en cada viaje. Características del producto: – Material: Cuero genuino. – Alto: 13 cm. – Ancho: 24 cm. – Fuelle: 10 cm. – Uso: Ideal para viajes, escapadas de fin de semana y organización diaria. – Capacidad: Espacio para llevar tus artículos de aseo personal y otros esenciales.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Morral Qullqi | Cuero 100% genuino El Morral Qullqi nace para acompañar el ritmo de quienes buscan una pieza funcional sin renunciar al carácter del cuero 100% genuino. Su diseño de líneas sobrias y proporciones equilibradas combina una presencia elegante con la practicidad necesaria para moverte con todo lo que necesitas durante el día. Su distribución permite llevar computador de hasta 16 pulgadas, documentos y objetos personales de manera organizada, con accesos estratégicos que facilitan el uso cotidiano. Los dos bolsillos delanteros y el bolsillo lateral ajustable mantienen a la mano aquello que necesitas con mayor frecuencia, mientras el bolsillo posterior de seguridad ofrece un espacio adicional para tus pertenencias. Las manijas permiten llevarlo cómodamente en la mano y sus correas ergonómicas y graduables se adaptan al cuerpo. Además, incorpora una correa o asa para sujetarlo a una maleta, convirtiéndolo en un aliado práctico para viajes, trabajo y desplazamientos. Características: Cuero 100% genuino. 2 bolsillos delanteros. 1 compartimento principal. Espacio para computador de hasta 16 pulgadas. División inteligente para documentos o computador. Bolsillo interno. Bolsill",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Morral Qullqi | Lona El Morral Qullqi en lona combina la personalidad de este diseño con el carácter distintivo de sus detalles en cuero. Su propuesta mezcla la textura de la lona con acabados en cuero 100% genuino, creando una pieza versátil de estética contemporánea y funcional para acompañar diferentes momentos del día. Su distribución está pensada para mantener tus pertenencias organizadas, con dos bolsillos delanteros y un espacio destinado para computador de hasta 16 pulgadas, acompañado de una división inteligente para documentos o dispositivos. El bolsillo interno, el bolsillo posterior de seguridad y el bolsillo lateral ajustable aportan opciones adicionales para distribuir tus objetos de forma práctica. Las manijas permiten llevarlo cómodamente en la mano, mientras que sus correas ergonómicas y graduables ofrecen un ajuste adecuado al llevarlo sobre los hombros. Además, incorpora una correa o asa que permite sujetarlo a una maleta, facilitando su uso durante viajes y desplazamientos. Características: Lona con detalles en cuero 100% genuino. 2 bolsillos delanteros. 1 compartimento principal. Espacio para computador de hasta 16 pulgadas. División inteligente para documentos",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Morral Munay | Cuero 100% genuino El Morral Munay está confeccionado en cuero 100% genuino y destaca por una distribución amplia y versátil, diseñada para mantener tus pertenencias organizadas durante el trabajo, los viajes o los desplazamientos cotidianos. Su compartimento principal se complementa con un espacio independiente para computador de hasta 16 pulgadas y una división inteligente para llevar documentos u otros elementos de forma ordenada. Su diseño incorpora múltiples opciones de acceso y almacenamiento, incluyendo dos bolsillos delanteros, un bolsillo lateral ajustable, un bolsillo interno y un compartimento posterior de seguridad. Las correas ergonómicas y graduables permiten transportarlo cómodamente, mientras que la correa o asa de ajuste a maleta facilita su uso durante los viajes. Características: Cuero 100% genuino. 2 bolsillos delanteros. 1 compartimento principal. Compartimiento independiente para computador de hasta 16 pulgadas. División inteligente para documentos o computador. Bolsillo interno. Bolsillo posterior de seguridad. Bolsillo lateral ajustable. Correas ergonómicas y graduables. Correa o asa ajustable para sujetarlo a una maleta. Herrajes tipo brush o",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino Garantizado ​Dimensiones: Alto 42 cm / Largo 29 cm / Ancho 14 cm ​1 Bolsillo principal con cierre Compartimiento para portátil de 15 pulgadas ​1 Bolsillo secundario con cierre ​2 Bolsillos delanteros con cierre ​1 Bolsillo posterior con cierre Características de Transporte: Correa para la maleta de viaje ​Herrajes: Metálicos de alta calidad tipo Brush ​Capacidad: Ideal para portátiles de hasta 15″, documentos, libros y objetos personales de uso diario o de viaje​ Morral Alvin | Cuero El Morral Alvin combina funcionalidad, comodidad y diseño en una pieza pensada para acompañar el día a día. Su estructura ofrece una distribución práctica para organizar tus esenciales, con dos compartimentos amplios, bolsillos delanteros y un espacio especialmente diseñado para computador de hasta 16 pulgadas. Sus correas ergonómicas y graduables permiten llevarlo cómodamente, mientras que el bolsillo posterior de seguridad brinda un espacio adicional para proteger objetos personales. Además, cuenta con una correa o asa que permite ajustarlo a una maleta, facilitando su uso durante viajes y desplazamientos. Características: Fabricado en Cuero. 2 bolsillos delanter",
  "agotado": false,
  "para_portatil": true
 },
 {
  "ref": "ALVIN LONA",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 210000,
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
  "descripcion_tienda": "Morral Alvin | Lona El Morral Alvin en lona combina funcionalidad, comodidad y un diseño versátil para acompañarte en el día a día. Su confección en lona le aporta una estética práctica y contemporánea, manteniendo la misma distribución funcional del modelo Alvin para facilitar la organización de tus esenciales. Cuenta con dos compartimentos amplios, dos bolsillos delanteros y un compartimiento especialmente diseñado para computador de hasta 16 pulgadas. Sus correas ergonómicas y graduables permiten llevarlo cómodamente, mientras que el bolsillo posterior de seguridad ofrece un espacio adicional para guardar objetos personales. Además, incorpora una correa o asa que permite ajustarlo a una maleta, ideal para facilitar tus desplazamientos. Características: Elaborado en lona. 2 bolsillos delanteros. 2 compartimentos amplios. Compartimiento para computador de hasta 16 pulgadas. Bolsillo interno. Bolsillo posterior de seguridad. Correas ergonómicas y graduables. Correa o asa ajustable para sujetarlo a una maleta. Herrajes tipo brush o latón viejo. Diseño funcional y versátil. Medidas: 42 cm de alto × 30 cm de largo × 15 cm de ancho.",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Morral Raymi | Cuero 100% genuino El Morral Raymi está elaborado en cuero 100% genuino y ofrece una estructura espaciosa para quienes necesitan llevar sus elementos de trabajo y uso diario de manera organizada. Su diseño cuenta con un compartimento principal y un espacio independiente para computador de hasta 16 pulgadas, además de una división inteligente que permite distribuir documentos y dispositivos con mayor facilidad. Dispone de tres bolsillos delanteros para acceder rápidamente a tus esenciales, un bolsillo lateral ajustable y un bolsillo posterior de seguridad para complementar su capacidad de almacenamiento. Las correas ergonómicas y graduables favorecen un transporte cómodo, mientras que la correa o asa de ajuste a maleta aporta practicidad durante los viajes y desplazamientos. Características: Cuero 100% genuino. 3 bolsillos delanteros. 1 compartimento principal. Compartimiento independiente para computador de hasta 16 pulgadas. División inteligente para documentos o computador. Bolsillo interno. Bolsillo posterior de seguridad. Bolsillo lateral ajustable. Correas ergonómicas y graduables. Correa o asa ajustable para sujetarlo a una maleta. Herrajes tipo brush o latón v",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "",
  "agotado": true,
  "para_portatil": false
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
  "descripcion_tienda": "Morral Sumak | Cuero 100% genuino El Morral Sumak está elaborado en cuero 100% genuino y ofrece una distribución práctica para acompañar tus actividades diarias. Su diseño integra dos compartimentos amplios que permiten separar y organizar tus pertenencias, junto con un espacio independiente para computador de hasta 16 pulgadas. Su bolsillo delantero facilita el acceso a los objetos que necesitas tener más a mano, mientras que el bolsillo interno aporta una zona adicional para mantener pequeños elementos organizados. Las correas ergonómicas y graduables permiten adaptarlo cómodamente a tu forma de llevarlo, y su correa o asa de ajuste a maleta lo convierte en una alternativa funcional para tus desplazamientos y viajes. Características: Cuero 100% genuino. 1 bolsillo delantero. 2 compartimentos amplios. Compartimiento para computador de hasta 16 pulgadas. Bolsillo interno. Correas ergonómicas y graduables. Correa o asa ajustable para sujetarlo a una maleta. Diseño práctico y versátil. Medidas: 41 cm de alto × 31 cm de largo × 12 cm de ancho.",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Morral Wasi | Cuero 100% genuino El Morral Wasi está elaborado en cuero 100% genuino y reúne una estética sobria con una distribución pensada para acompañarte con comodidad durante el día. Su diseño de proporciones equilibradas ofrece el espacio necesario para llevar tus elementos personales, documentos y computador, manteniendo una apariencia limpia y versátil. Sus dos bolsillos delanteros facilitan el acceso a objetos de uso frecuente, mientras que el espacio para computador de hasta 16 pulgadas incorpora una división inteligente para organizar documentos y dispositivos. El bolsillo interno, el bolsillo posterior de seguridad y el bolsillo lateral ajustable complementan la distribución y permiten aprovechar mejor el interior. La manija brinda una opción adicional para transportarlo, mientras que las correas ergonómicas y graduables permiten ajustarlo cómodamente al cuerpo. Además, la correa o asa para sujetarlo a una maleta aporta practicidad en viajes y desplazamientos. Características: Cuero 100% genuino. 2 bolsillos delanteros. 1 compartimento principal. Espacio para computador de hasta 16 pulgadas. División inteligente para documentos o computador. Bolsillo interno. Bolsillo ",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Morral Quarzo | Cuero 100% genuino El Morral Quarzo está elaborado en cuero 100% genuino y presenta un diseño funcional que facilita la organización de tus objetos esenciales. Su estructura incorpora un compartimento principal y un espacio independiente para computador de hasta 16 pulgadas, ofreciendo una distribución práctica para acompañarte en la jornada laboral, universitaria o en tus desplazamientos. Incluye un bolsillo delantero y un bolsillo posterior de seguridad para mantener a la mano y protegidos los elementos que necesitas con mayor frecuencia. Sus correas ergonómicas y graduables proporcionan comodidad durante el transporte, mientras que la correa o asa para ajustar a una maleta lo convierte en un complemento práctico para viajes y trayectos diarios. Características: Cuero 100% genuino. 1 bolsillo delantero. 1 compartimento principal. Compartimiento independiente para computador de hasta 16 pulgadas. Bolsillo interno. Bolsillo posterior de seguridad. Correas ergonómicas y graduables. Correa o asa ajustable para sujetarlo a una maleta. Herrajes tipo brush o latón viejo. Diseño funcional para uso diario y desplazamientos. Medidas: 43 cm de alto × 31 cm de largo × 11 cm d",
  "agotado": false,
  "para_portatil": true
 },
 {
  "ref": "DRIVE",
  "categoria": "morral",
  "linea": "morrales",
  "precio_detal": 270000,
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino Dimensiones: Alto 38 cm / Largo 27 cm / Ancho 11 cm Compartimiento principal con capacidad para portátil de 14 pulgadas 5 bolsillos externos con cierre 2 bolsillos laterales 1 bolsillo interno con cierre. Correas de hombro ajustable y acolchada. Manufactura : Artesanal Morral Drive | Cuero 100% genuino El Morral Drive está elaborado en cuero 100% genuino y ha sido pensado para quienes necesitan llevar sus esenciales de forma práctica, cómoda y organizada. Su diseño combina amplitud y funcionalidad en una pieza versátil, ideal para acompañar las jornadas de trabajo, estudio, viajes y desplazamientos cotidianos. Sus tres bolsillos delanteros y dos laterales permiten distribuir fácilmente los objetos de uso frecuente, mientras que el espacio destinado para computador de hasta 16 pulgadas incorpora una división inteligente para documentos y dispositivos. El bolsillo interno y el posterior de seguridad completan una distribución pensada para mantener todo en orden. La tapa con broche y la manija aportan distintas opciones de acceso y transporte. A esto se suman las correas ergonómicas y graduables, junto con la correa o asa que permite sujetarlo a u",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Material Exterior: Cuero 100% genuino Dimensiones : Alto 40 cm / Largo 29 cm / Ancho 12 cm 1 compartimiento principal con cierre , apto para portátil de 14 pulgadas 1 bolsillo interno con cierre 2 bolsillos delanteros con cierre 1 bolsillo posterior 2 Morraleras (bolsillos laterales para botellas de agua/ objetos pequeños) Asa para la maleta de viaje Herrajes metálicos con acabado Brush Manufactura Artesanal Morral Quilla | Cuero 100% genuino El Morral Quilla está elaborado en cuero 100% genuino y destaca por una estructura amplia que combina practicidad y presencia. Su diseño está pensado para acompañar jornadas de trabajo, estudio o viajes, ofreciendo diferentes espacios para distribuir tus pertenencias de manera cómoda y ordenada. Los dos bolsillos delanteros permiten acceder fácilmente a los objetos de uso frecuente, mientras que el espacio destinado para computador de hasta 16 pulgadas incorpora una división inteligente para organizar documentos y dispositivos. A esto se suman un bolsillo interno, dos bolsillos laterales y un bolsillo posterior de seguridad, ampliando sus posibilidades de almacenamiento. Las manijas con broche ofrecen una alternativa adicional para transportar",
  "agotado": false,
  "para_portatil": true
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
  "descripcion_tienda": "Material: Cuero de alta calidad Compartimento principal: 3 compartimientos con cierre 1 tapa con íman que reflejan seguridad y estilo 1 bolsillo posterior con cierre Correas de hombro: Dos correas ajustables y otra desmontable Herraje: Color dorado de alta calidad Diseño: Estructurado y compacto, ideal para el uso diario Versatilidad: Múltiples opciones de transporte gracias a sus correas desmontables Apto para Tablet Dimensiones: Alto: 34 cm largo: 27 cm ancho: 11 cm Morral Nina | Cuero 100% genuino El Morral Nina está hecho para acompañarte con estilo y practicidad allá donde vayas. Elaborado en cuero 100% genuino, su diseño compacto combina una estética cuidada con la versatilidad de poder llevarlo de diferentes maneras, adaptándose fácilmente a tu rutina, desde una jornada de trabajo hasta una salida casual. Su interior está pensado para mantener tus esenciales bien organizados, con espacio independiente para una tablet de hasta 10 pulgadas y un bolsillo adicional para tus objetos personales. En el exterior, el bolsillo delantero permite tener a mano lo que necesitas con frecuencia, mientras que el bolsillo posterior de seguridad ofrece un espacio más discreto para tus pertenen",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Dimensiones: Alto 30.5 cm / Largo 23 cm / Ancho 11 cm 1 Bolsillo principal con cierre 2 bolsillos delanteros con cierre Tapa con broche de imán Bolsillo posterior con cierre Correas: Ajustables Herrajes: Dorado de alta calidad Manufactura: Artesanal Morral Qara | Cuero 100% genuino El Morral Qara está elaborado en cuero 100% genuino y combina una silueta compacta con detalles que le dan personalidad. Su diseño de 33 × 28 × 14 cm resulta ideal para quienes buscan llevar sus esenciales de forma cómoda y organizada, con una pieza que se adapta naturalmente a diferentes momentos del día. La tapa con broche aporta un cierre práctico y distintivo, mientras que los dos bolsillos delanteros permiten acceder fácilmente a los objetos que necesitas tener cerca. En el interior encontrarás dos bolsillos adicionales y espacio para una tablet de hasta 10 pulgadas, facilitando la organización de tus pertenencias sin ocupar más espacio del necesario. Sus correas de cuero graduables ofrecen comodidad al llevarlo como morral, mientras que la manija brinda una alternativa adicional de transporte. El bolsillo posterior de seguridad completa su funcionalidad y añade un espacio discreto para tus objetos ",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Morral Rumi | Cuero 100% genuino El Morral Rumi combina la elegancia del cuero 100% genuino con un formato compacto y funcional, pensado para acompañarte con comodidad sin cargar de más. Su diseño de 34 × 29 × 12 cm ofrece una silueta práctica para el día a día, ideal para llevar tus esenciales con una apariencia sobria y cuidada. Su interior está pensado para mantener cada pertenencia en su lugar, con cuatro bolsillos que facilitan la distribución de objetos personales y espacio para una tablet de hasta 10 pulgadas. En el exterior, el bolsillo delantero con broche permite acceder rápidamente a lo que necesitas, mientras que el bolsillo posterior de seguridad ofrece una ubicación más discreta para tus pertenencias. Las correas de cuero graduables permiten ajustar el morral cómodamente al cuerpo, y su manija ofrece una alternativa para llevarlo en la mano. Los herrajes tipo brush o latón viejo completan la pieza con un acabado que refuerza su carácter clásico y atemporal. Características: Cuero 100% genuino. 1 bolsillo delantero con broche. 1 compartimento principal. Espacio para tablet de hasta 10 pulgadas. 4 bolsillos internos. Bolsillo posterior de seguridad. Manija. Correas de c",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Material Exterior: Cuero 100% Genuino ​Dimensiones:​Largo: 23 cm/ ​Alto: 30 cm/ ​Ancho: 12 cm ​2 Compartimientos principales con cierre ​1 Bolsillo frontal con cierre ​1 Bolsillo posterior con cierre 2 bolsillos laterales ​Correas: En cuero, ajustables y ergonómicas. ​Herrajes: Acabado brush ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia Morral Isa | Cuero 100% genuino El Morral Isa está elaborado en cuero 100% genuino y ofrece una combinación equilibrada entre tamaño, comodidad y funcionalidad. Su formato de 31 × 26 × 15 cm lo convierte en una opción práctica para llevar tus esenciales con facilidad, manteniendo una estética sobria que se adapta tanto a la rutina diaria como a diferentes ocasiones. Su distribución exterior facilita el acceso a tus pertenencias gracias a sus dos bolsillos delanteros y dos laterales, mientras que el interior cuenta con dos bolsillos adicionales y espacio para una tablet de hasta 10 pulgadas. El bolsillo posterior de seguridad aporta un lugar discreto para aquellos objetos que prefieres mantener protegidos. Las correas de cuero graduables permiten llevarlo cómodamente sobre los hombros, y la manija ofrece un",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Morral Lia | Cuero 100% genuino El Morral Lia está elaborado en cuero 100% genuino y reúne en un formato compacto todo lo necesario para acompañarte con comodidad durante el día. Su diseño de 29 × 27 × 14 cm ofrece una alternativa práctica para quienes buscan llevar sus esenciales de forma organizada, sin renunciar a una estética sobria y cuidada. Su tamaño permite transportar una tablet de hasta 10 pulgadas, junto con otros objetos personales. El bolsillo delantero facilita el acceso a lo que necesitas con mayor frecuencia, mientras que los dos bolsillos internos ayudan a mantener pequeños elementos organizados. En la parte posterior, el bolsillo de seguridad brinda un espacio adicional para proteger tus pertenencias. Las correas de cuero graduables aportan comodidad y refuerzan el carácter del diseño, mientras que la manija permite llevarlo fácilmente en la mano. Los herrajes tipo brush o latón viejo completan su apariencia con un detalle distintivo. Características: Cuero 100% genuino. 1 bolsillo delantero. 1 compartimento principal. Espacio para tablet de hasta 10 pulgadas. 2 bolsillos internos. Bolsillo posterior de seguridad. Manija. Correas de cuero graduables. Herrajes tipo",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Bolso Súa | Cuero 100% genuino El Súa combina funcionalidad y estilo en un diseño pensado para el hombre que busca llevar sus esenciales de manera práctica y cómoda. Está elaborado en cuero 100% genuino y cuenta con cierre metálico que complementa su diseño sobrio y moderno. Su correa en reata de excelente calidad permite llevarlo cómodamente al hombro o cruzado, convirtiéndolo en un accesorio ideal para el día a día. Características: Cuero 100% genuino. Cierre metálico. Correa en reata de excelente calidad. Diseño para caballero. Cómodo para llevar al hombro o cruzado. Medidas: 22 cm de alto × 19 cm de ancho × 9 cm de fondo.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​​Material Exterior: Cuero 100% Genuino ​​Dimensiones : Alto 23 cm / Largo 20 cm / Ancho 5 cm ​1 Compartimiento principal con cierre ​1 Bolsillo externo con cierre ​1 Bolsillo externo con broche ​1 Bolsillo en la parte trasera ​1 Bolsillo interno con cierre ​Correa: En cuero, ajustable ​Herrajes: Metálicos de tipo brush ​Capacidad: Ideal para llevar lo esencial (teléfono, cartera, llaves, agenda). ​Manufactura: Artesanal Bolso en cuero 100% genuino | Diseño, comodidad y funcionalidad Un bolso pensado para acompañarte en el día a día sin renunciar al estilo. Elaborado en cuero 100% genuino, combina un diseño moderno con espacios funcionales para mantener tus esenciales organizados. Cuenta con cremalleras metálicas que aportan resistencia y un acabado elegante. Su distribución incluye un bolsillo trasero con cierre, un compartimento principal con cierre y un bolsillo interno con cierre, ideales para organizar tus pertenencias de manera práctica y segura. Su diseño versátil permite llevarlo cruzado o al hombro, brindándote comodidad en cada paso y adaptándose fácilmente a diferentes ocasiones. Características: – Cuero 100% genuino. – Cremalleras metálicas. – Bolsillo trasero con cierr",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​Material Exterior: Cuero de Búfalo ​Ancho: 4 cm ​Herrajes: Hebilla de alta calidad, color níquel mate ​Estilo: Versátil, tanto para looks elegantes como urbanos ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia “Descubre el poder de la versatilidad y la durabilidad con la Correa de Cuero de Búfalo de IntiQara. Esta pieza ha sido diseñada para quienes valoran la autenticidad y la calidad por encima de todo. Es el complemento ideal para cualquier atuendo, un accesorio que combina la robustez inherente del cuero de búfalo con un diseño sofisticado que se adapta a cada ocasión.”",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​Material Exterior: Cuero de Búfalo ​Ancho: 4 cm ​Herrajes: Hebilla de alta calidad, color níquel mate ​Estilo: Versátil, tanto para looks elegantes como urbanos ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia “Descubre el poder de la versatilidad y la durabilidad con la Correa de Cuero de Búfalo de IntiQara. Esta pieza ha sido diseñada para quienes valoran la autenticidad y la calidad por encima de todo. Es el complemento ideal para cualquier atuendo, un accesorio que combina la robustez inherente del cuero de búfalo con un diseño sofisticado que se adapta a cada ocasión.”",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​Material Exterior: Cuero 100% Genuino ​Dimensiones: ​Alto: 16 cm/ ​Largo: 22 cm/ ​Ancho: 7 cm ​1 Compartimiento principal con cierre ​1 Bolsillo interno con cierre ​1 Bolsillo posterior con cierre ​Correa: Tejida, para uso de hombro o cruzado ​Herrajes: Color dorado de alta calidad ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia ​”El Bolso KANTU de IntiQara es la fusión perfecta entre practicidad y lujo. Con un diseño pequeño, pero impactante, este bolso está pensado para acompañarte con ligereza sin sacrificar la sofisticación, ideal para llevar lo esencial, mientras que sus detalles de alta gama garantizan que serás el centro de atención.",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "​Material Exterior: Cuero especial encerado ​Dimensiones: ​Alto: 15 cm/ ​Largo: 21 cm/ ​Ancho: 6 cm ​Correa: reata estampada 4cm ancho ​Herrajes: Tipo brush ​Características: Confeccionado totalmente a mano, tamaño pequeño y práctico. ​Estilo: Elegante, para uso urbano, de trabajo y en ocasiones especiales. ​Manufactura: Artesanal ​Marca: IntiQara ​Origen: Hecho a mano en Pasto, Nariño, Colombia. ​”Cada Bolso WAYRA es una pieza única, confeccionada totalmente a mano con un cuero especial encerado que le otorga un toque distintivo y exclusivo. Este proceso artesanal no solo garantiza la durabilidad, sino que también realza la belleza natural del material, permitiendo que desarrolle una pátina única con el tiempo.”",
  "agotado": false,
  "para_portatil": false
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
  "descripcion_tienda": "Material: 100% Cuero Genuino de Máxima Calidad. Diseño: Elegante y funcional con solapa frontal vertical y bolsillo lateral texturizado/estampado. Cierre principal: Cremallera superior segura. Interior: Amplio compartimento con bolsillos organizadores Exterior: Un bolsillo lateral abierto para fácil acceso. Bolsillo trasero secreto con cremallera. Correas: Dos correas de hombro ajustables para mayor confort. Herrajes: Metálicos en tono dorado pulido. Dimensiones aproximadas: Alto 36 cm Largo: 28 cm Ancho: 13 cm Uso: Ideal para el día a día, trabajo, estudio, viajes cortos, capacidad para portátil de 14 pulgadas Morral Yaku | Cuero 100% genuino El Morral Yaku es una pieza pensada para quienes prefieren llevar lo esencial con estilo, comodidad y libertad de movimiento. Elaborado en cuero 100% genuino, su formato compacto combina una estética sobria con una distribución funcional que se adapta fácilmente al trabajo, el estudio y los planes de cada día. Su tamaño permite transportar cómodamente un computador de hasta 13 pulgadas, junto con documentos y objetos personales. El bolsillo delantero y los dos laterales facilitan el acceso a lo que necesitas durante la jornada, mientras que e",
  "agotado": false,
  "para_portatil": true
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
  // Precio por mayor: lo define un asesor. El bot no cotiza por mayor.
  if (tipo === "mayor") return { status: 409, body: { error: "por_mayor_asesor", mensaje: "El precio por mayor lo confirma un asesor." } };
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
    const variante = p.sitio.colores.find(x => normalize(x.color) === c && x.disponible) || p.sitio.colores.find(x => normalize(x.color) === c);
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

// Aviso al asesor por WhatsApp cuando entra un pedido nuevo (el cliente pasa a asesor para el pago).
const ASESOR_WA = "573166559737";
const WA_PHONE_NUMBER_ID = "597907523413541"; // número de WhatsApp que envía los mensajes
async function avisarAsesor(env, order) {
  if (!env.KAPSO_API_KEY) return "no_configurado"; // falta el secreto KAPSO_API_KEY en esta función
  const lineas = (order.lineas || []).map(l => `${l.reference} ${l.color || ""} x${l.cantidad}`).join(", ");
  const texto = `Nuevo pedido ${order.number}\nCliente: ${order.customer.name} (${order.customer.phone})\nCiudad: ${order.customer.city}\nProductos: ${lineas}\nTotal: ${order.total_texto || order.total_productos}\nRevisar y atender por Kapso Inbox.`;
  try {
    const r = await fetch(`https://api.kapso.ai/meta/whatsapp/v24.0/${WA_PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: { "X-API-Key": env.KAPSO_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to: ASESOR_WA, type: "text", text: { body: texto.slice(0, 4000) } }),
    });
    return r.ok ? "enviado" : "error_" + r.status;
  } catch (e) { return "error_red"; }
}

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
    const aviso_asesor = await avisarAsesor(env, order);
    const idx = (await env.KV.get("orders:index", { type: "json" })) || [];
    idx.unshift(number); await env.KV.put("orders:index", JSON.stringify(idx.slice(0, 1000)));

    return Response.json({
      order_id: number, number, customer_id: cust.customer_id, customer_matched_by: cust.matched_by, customer_created: cust.created, total: q.body.total_productos, total_texto: q.body.total_texto, currency: MONEDA,
      lineas: q.body.lineas, envio: q.body.envio, requiere_asesor: q.body.requiere_asesor,
      status: order.status, public_url: null, payment_link: null, aviso_asesor,
      medios_de_pago: MEDIOS_DE_PAGO,
      instrucciones_pago: "Transferir el valor de los productos a uno de los medios de pago y enviar el comprobante por este chat. El costo de envío lo confirma un asesor.",
    }, { status: 201 });
  } catch (e) {
    return Response.json({ error: "internal_error", detail: String(e && e.message || e) }, { status: 500 });
  }
}
