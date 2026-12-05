"""Genera data/catalogo.json desde los catálogos IntiQara 2026 (bolsos y morrales).

Medidas bolsos: alto x ancho x fondo (cm), confirmadas en el PDF.
Medidas morrales: tal como aparecen en el texto del catálogo (orden no confirmado).
"""
import json, pathlib

def P(ref, cat, linea, detal, mayor, medidas, colores, notas="", slogan="", material=None, colores_pendientes=False):
    return dict(ref=ref, categoria=cat, linea=linea, precio_detal=detal, precio_mayor=mayor,
                medidas_cm=medidas, colores=colores, notas=notas, slogan=slogan,
                material=material, colores_pendientes=colores_pendientes)

B, M = "bolsos", "morrales"
items = [
 P("KIREL","bolso de hombro",B,150000,130000,"14 x 27 x 8",["lima","negro","camel","azul claro","blanco"],"Nueva colección. Correas con hebilla y llavero de cuero.","Nueva colección"),
 P("YURAK","bolso grande",B,185000,None,"25 x 40 x 13",["crema","rojo","negro","cognac","café"],"Bolsillo frontal con cierre.","Capacidad y elegancia"),
 P("KILLARY","bolso de hombro",B,150000,130000,"18 x 26 x 9",["crema","rojo","plateado","cobre","rosa cobre","café oscuro"],"Correas con hebilla.","Cómodo, elegante y versátil"),
 P("SHANTI","bolso de mano",B,165000,140000,"23 x 28 x 9.5",["beige","verde menta","rojo","rojo envejecido","negro","camel"],"Cierres laterales y correa larga; algunos con detalle floral.","Costuras excelentes, calidad garantizada"),
 P("PRIMAVERA","manos libres",B,150000,130000,"20 x 21 x 13",["crema","verde menta","rojo","negro"],"Llavero de eslabones de cuero; bolsillo trasero con cierre.","Para quien entiende que menos es más… pero mejor"),
 P("TIKA","manos libres",B,138000,115000,"16 x 20 x 5.5",["rojo","negro","azul","moka con tejido azul","mostaza","camel","taupe","crema"],"Solapa con trenzado en X, correa cruzada.","El mejor compañero para el día a día"),
 P("INTI","manos libres",B,155000,125000,"20 x 19 x 9",["rojo","negro","camel con taupe"],"Convertible: bolso de mano, mochilita o cruzado.","El detalle en cuero que transforma tu look"),
 P("QORI","manos libres",B,148000,120000,"15 x 21 x 6",["gris","café","negro","verde menta","vino","rojo"],"Acolchado en rombos; correa tejida intercambiable en varios diseños.","Elegancia en cada paso"),
 P("SAM","manos libres",B,165000,135000,"15 x 23 x 7",["negro","rojo","gris","camel"],"Se usa cruzado o como riñonera (cinturón).","Llévalo de la forma que más se adapte a ti"),
 P("CANDY","manos libres",B,150000,135000,"15 x 22 x 8",["crema","rojo"],"Manija y correa decorada.","Cada detalle, un tributo al arte en cuero","cuero 100%"),
 P("KITTY","manos libres",B,105000,95000,"14 x 18 x 10",["vino perforado","amarillo","verde estampado","blanco","rojo","azul agua"],"Tipo baúl con asas y correa larga. MINI KITTY aparece en el catálogo sin precio propio.","Diseños que desafían el tiempo, no las tendencias"),
 P("NECESER","accesorio",B,120000,95000,"14 x 27 x 8",["verde militar","negro","camel","beige","arena","café","azul marino"],"Asa de mano y cierre superior.","Accesorio indispensable"),
 P("COSMETIQUERA","accesorio",B,75000,55000,"15 x 26",["beige","crema","negro","azul claro","camel","gris verdoso","rojo","topo","azul acero","vino","rosado"],"Forma hexagonal con muñequera.","Funcionalidad y estilo"),
 P("LOVER","manos libres (promo)",B,65000,None,"16 x 21 x 8",["rosado liso","rosado estampado geométrico","rosado estampado azul/amarillo","blanco osos café","blanco osos beige","blanco geométrico azul/amarillo","azul marino liso","azul marino estampado multicolor"],"PROMOCIÓN. Aplican términos y condiciones (no detallados).","Cada costura, una promesa de durabilidad y distinción"),
 P("QULLQI","morral",M,235000,180000,"37 / 27 / 11",[],"Nueva colección.","",  "cuero 100%",True),
 P("QULLQI LONA","morral",M,210000,155000,"37 / 27 / 11",[],"Versión en lona. Nueva colección.","",None,True),
 P("MUNAY","morral",M,280000,None,"41 / 29 / 13",[],"Nueva colección.","",None,True),
 P("ALVIN","morral",M,275000,210000,"44 / 30 / 15",[],"Una foto del catálogo muestra $265.000: confirmar.","Espacio incomparable y diseño exclusivo",None,True),
 P("ALVIN LONA","morral",M,255000,195000,"44 / 30 / 15",[],"Mismo diseño de ALVIN, textura diferente.","",None,True),
 P("RAYMI","morral",M,290000,220000,"40 / 29 / 12",[],"Nueva colección.","Diseño y calidad incomparable",None,True),
 P("HUAYNA","morral",M,275000,220000,"40 / 29 / 12",[],"Nueva colección.","Compatible con cualquier estilo",None,True),
 P("SUMAK","morral",M,255000,190000,"41 / 31 / 12",[],"","El complemento perfecto",None,True),
 P("WASI","morral",M,260000,195000,"42 / 30 / 14",[],"","Elegancia, comodidad y funcionalidad",None,True),
 P("QUARZO","morral",M,245000,185000,"40 / 29 / 11",[],"Nueva colección.","",None,True),
 P("DRIVE","morral",M,245000,185000,"38 / 27 / 11",[],"","El favorito de todos",None,True),
 P("QUILLA","morral de viaje",M,275000,210000,"40 / 29 / 12",[],"Interior de lona contramarcada.","El viaje merece un compañero de piel impecable",None,True),
 P("NINA","morral",M,205000,165000,"34 / 26 / 10",[],"","Doble funcionalidad, diseño y versatilidad",None,True),
 P("QARA","morral",M,185000,145000,"31 / 25 / 10",[],"","Un clásico que vuelve y no decepciona",None,True),
 P("RUMI","morral",M,185000,145000,"33 / 30 / 10 (por confirmar)",[],"","Versátil y exclusivo",None,True),
 P("ISA","morral",M,175000,155000,"31 / 24 / 11",[],"","Estilo con cuero de la mejor calidad",None,True),
 P("LIA","morral",M,180000,150000,"29 / 25 / 10",[],"","Cada costura, una promesa de durabilidad y distinción",None,True),
 P("SÚA","bolso para caballero",M,160000,140000,None,[],"Cierre metálico y correa en reata.","Diseño moderno y funcional","cuero 100% genuino",True),
 P("MAKI","bolso para caballero",M,165000,140000,None,[],"Bolsillo trasero con cierre, principal e interno con cierre; cruzado o al hombro.","Diseño, comodidad y funcionalidad","cuero 100% genuino",True),
]
fotos = json.loads((pathlib.Path(__file__).resolve().parent.parent / "data" / "fotos.json").read_text(encoding="utf-8"))["fotos"]
for it in items:
    it["foto"] = fotos.get(it["ref"])
fc = json.loads((pathlib.Path(__file__).resolve().parent.parent / "data" / "fotos_color.json").read_text(encoding="utf-8"))
for it in items:
    it["fotos_color"] = fc.get(it["ref"], {})
out = pathlib.Path(__file__).resolve().parent.parent / "data" / "catalogo.json"
out.write_text(json.dumps({"moneda":"COP","marca":"IntiQara","productos":items}, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(items), "productos ->", out)
