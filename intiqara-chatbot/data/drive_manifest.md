# Manifiesto de fotos — carpeta Drive "FOTOGRAFIA ALL BAGS"
ID carpeta: 1qjfHrQ1hz2ASiUJaU9L6zO-Hm3vLB4He (más de 500 elementos)

## Estado
- Acceso verificado: el buscador (name contains / in parents) y la descarga funcionan.
- El conector devuelve 10 archivos por consulta: hay que paginar con nextPageToken.
- Convenciones de nombre distintas: "QARA ROJO FRONT.png" (mayúsculas) y "Tika Beige Front.png" (mixto).

## Ya procesado (fotos por color en assets/fotos-color/ y data/fotos_color.json)
- QARA: rojo, rojo-beige, beige, beige-miel, miel-camel, camel-miel, miel, miel-beige, negro
- QUILLA2NEW: cafe-miel, cafe
- DRIVE: bronce, miel, negro-liso, cafe-encerado, cafe-liso, miel-puntos, negro-puntos2, negro-puntos
- TIKA: beige, camel, naranja, miel (vistas FRONT; en Drive no hay TIKA negro)
- SAM: negro, miel, gris, rojo (una foto FRONT por color; Drive tiene 4 FRONT)
- SHANTI (en Drive 'SHANTY'): negro, beige con mariposas, verde, rojo encerado. Pendiente: rojo con flores (ROJO2) y miel, camel 2/3 y otras variantes; el catálogo no tiene esos matices.
- INTI: negro, rojo, camel con taupe. Drive tiene además azul, miel, camel-miel y negro-miel, que el catálogo no tiene: pendiente de aprobación.
- KILLARY: cobre (bronce), café oscuro (café encerado), rojo, crema (beige), plateado (plata). Negro en Drive pero el catálogo no tiene negro para KILLARY: pendiente de aprobación.
- YURAK: café, negro, beige, rojo (miel en Drive, pero el catálogo no tiene miel para YURAK: pendiente de aprobación)
- QORI: café, rojo, negro, gris (una foto por color; Drive tiene 13 FRONT en total, con variantes Café2, Negro2-5, Camel, Camel2-3 y Gris2 que no se usan porque el catálogo no las distingue)

## Sin fotos en Drive
- KITTY: amarillo, blanco. Las fotos de Drive son de MINI KITTY (el catálogo no tiene precio propio para MINI KITTY). Foto 'uva' (café oscuro) pendiente: el catálogo dice 'vino perforado'.
- LOVER: ninguna foto en la carpeta de productos. Búsquedas 'LOVER' y 'Lover' en la carpeta y en Drive solo devuelven archivos de una canción ajena al producto. Las fotos de LOVER que usa el bot salen de intiqara.com.
- KIREL: ninguna búsqueda encuentra archivos con 'KIREL' (ni en la carpeta ni en Drive). Verificado con name contains 'KIREL', 'Kirel' y 'Kir'. Las fotos de KIREL que usa el bot salen de intiqara.com (imagen principal, ya revisada). Para fotos por color hace falta que la marca las suba a Drive con ese nombre.

## Pendiente
- Resto de familias: QORI, SAM, KIREL, KILLARY, INTI, LOVER, KITTY, SHANTI, PRIMAVERA, YURAK, CANDY, MAKI, SÚA, COSMETIQUERA, NECESER, ALVIN, QULLQI, RAYMI, WASI, SUMAK, QUARZO, NINA, RUMI, ISA, LIA, MUNAY, WAYRA, KANTU, YAKU, IKARI, MISKI, correas, portacelulares, etc.
- Interiores (INT / LAT / POST) no se usan en el bot todavía.

## Cómo continuar
1. Listar por familia: name contains '<FAMILIA>' and name contains 'FRONT', paginando nextPageToken.
2. Descargar cada FRONT, revisar que el producto y el color coincidan, reducir a 900 px (JPG) en assets/fotos-color/<ref>-<color>.jpg.
3. Agregar la entrada en data/fotos_color.json y, si el color no está en el catálogo, decidir si se agrega (los colores del catálogo se cambian solo con aprobación).
4. Regenerar: python3 tools/build_catalog.py && python3 kapso/build.py && python3 kapso/deploy.py
