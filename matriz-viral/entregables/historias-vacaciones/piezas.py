#!/usr/bin/env python3
"""Cuadros de historia 1080x1920 de las vacaciones (12-dic al 4-ene). Mismo estilo que historias2.py
(cierres naranja y azules ya aprobados). Sin stickers: la interacción va escrita.
Salida: out/<ID>.html → render con render-h.js → out/<ID>.jpg"""
import os, re, html
H = os.path.dirname(os.path.abspath(__file__))
S = os.path.dirname(H)
PD = '/home/user/meta-ads-dashboard.html/matriz-viral/entregables/plantilla-diciembre/'
RH = '/home/user/meta-ads-dashboard.html/recursos/img/historias/'
BR = S + '/banco-real/'
OUT = H + '/out'; os.makedirs(OUT, exist_ok=True)
esc = html.escape
src_h2 = open(PD + 'historias2.py').read()
CSS = re.search(r'CSS = """(.*?)"""', src_h2, re.S).group(1)
CSS += """
.opts{margin-top:40px}
.blq{font-size:44px}
.reply{margin-top:40px}
.big{font-family:'Anton';font-size:150px;line-height:1;text-transform:uppercase;color:#F08A3C;text-shadow:0 6px 30px rgba(4,12,28,.8)}
.phone{align-self:center;display:flex;gap:26px;margin-top:40px}
.phone img{width:330px;border-radius:38px;border:6px solid #fff;box-shadow:0 30px 70px rgba(0,0,0,.6)}
.web{align-self:center;width:920px;border-radius:22px;border:5px solid #fff;box-shadow:0 30px 70px rgba(0,0,0,.6);margin-top:40px;overflow:hidden}
.web img{display:block;width:100%}
.cert{align-self:center;width:930px;height:400px;border-radius:18px;border:5px solid #fff;box-shadow:0 30px 70px rgba(0,0,0,.6);margin-top:40px;overflow:hidden;transform:rotate(-1.5deg)}
.cert img{display:block;width:100%}
.precio{display:flex;align-items:baseline;gap:26px;margin-top:26px;font-family:'Anton'}
.precio b{font-size:150px;color:#F08A3C;font-weight:400}.precio s{font-size:64px;color:#C9D6EA}
"""
FUENTES = 'file://' + S + '/plantilla/fonts/local.css'
HEAD = "<!doctype html><html><head><meta charset='utf-8'><link rel='stylesheet' href='" + FUENTES + "'><style>" + CSS + "</style></head>"
YA = "<div class='perfil' style='align-self:flex-start;text-align:left'>Ya está en nuestro perfil 👉 <b>@design_modeling_dg</b></div>"


def u(p): return 'file://' + p


def velo(fuerte=0):
    c = lambda x: min(.93, x + (.25 if fuerte else 0))
    return f"<div class='velo' style='background:linear-gradient(180deg, rgba(10,26,51,{c(.82)}) 0%, rgba(10,26,51,{c(.55)}) 26%, rgba(10,26,51,{c(.40)}) 60%, rgba(10,26,51,{c(.85)}) 100%)'></div>"


def page(body, bg, fuerte=0, blur=0, plano=0, color=None):
    if color:
        b = f"<div class='bg' style='background:{color}'></div>"; v = ''
    else:
        b = f"<div class='bg' style=\"background-image:url('{u(bg)}');{'filter:blur(26px);' if blur else ''}\"></div>"
        v = f"<div class='velo' style='background:rgba(10,26,51,.72)'></div>" if plano else velo(fuerte)
    hdr = f"<header><img class='dg' src='{u(PD + 'dg-blanco.png')}'><i></i><img class='atc' src='{u(PD + 'atc-wht.png')}'></header>"
    return HEAD + f"<body>{b}{v}{hdr}<div class='zona'>{body}</div></body></html>"


def h(t, size=None):
    n = len(t)
    if size is None: size = 96 if n <= 45 else (80 if n <= 80 else (68 if n <= 120 else 60))
    return f"<h2 style='font-size:{size}px'>{esc(t)}</h2>"


def pregunta(q, opts, bg, kick='Pregunta del día', fuerte=0):
    ns = ', '.join(str(i) for i in range(1, len(opts))) + f' o {len(opts)}'
    bl = ''.join(f"<div class='blq'><i>{i}</i>{esc(o)}</div>" for i, o in enumerate(opts, 1))
    body = (f"<div class='raya'></div><div class='kick'>{esc(kick)}</div>{h(q)}<div class='opts'>{bl}</div>"
            f"<div class='reply'><span>Respóndeme {ns}</span><em>Enviar</em></div>")
    return page(body, bg, fuerte)


def respuesta(big, sub, bg, kick='La respuesta', perfil=True, fuerte=1, extra=''):
    body = (f"<div class='raya'></div><div class='kick'>{esc(kick)}</div><div class='big'>{esc(big)}</div>"
            f"<p class='sub'>{esc(sub)}</p>{extra}{YA if perfil else ''}")
    return page(body, bg, fuerte)


def comenta(palabra, sub, bg, donde='en el post de hoy', perfil=True, det='', naranja=False):
    body = (f"<div class='raya' style='{'background:#0A1A33' if naranja else ''}'></div><h1 style='font-size:112px'>Comenta</h1>"
            f"<div><span class='pill' style='{'background:#0A1A33' if naranja else ''}'>{esc(palabra)}</span></div>"
            f"<p class='sub'><b>{esc(donde)}</b> {esc(sub)}</p>"
            + (f"<p class='det' style='{'color:#fff' if naranja else ''}'>{esc(det)}</p>" if det else '')
            + (YA.replace('color:#F08A3C', '') if perfil else ''))
    if naranja:
        return page(body, None, color='#E07A2E')
    return page(body, bg, fuerte=1)


def dentro(t, media, bg, sub='', kick='Así se ve por dentro'):
    body = f"<div class='raya'></div><div class='kick'>{esc(kick)}</div>{h(t, 76)}{media}" + (f"<p class='sub' style='font-size:44px'>{esc(sub)}</p>" if sub else '')
    return page(body, bg, blur=1, plano=1)


def saludo(art, linea):
    body = f"<div class='card' style='width:760px;height:950px;transform:none;margin-top:0'><img src='{u(art)}'></div><div class='perfil'>{esc(linea)}</div>"
    return page(body, art, blur=1, plano=1)


C = H + '/campus/'
F = H + '/feed/'
PI = PD + 'img/'
P = {
 # 12-dic · combinaciones
 'P-01': pregunta('¿Con qué factores diseñas tú?', ['1,4 y 1,7', '1,2 y 1,6'], PI + 'columnas-t.png'),
 'R-01': respuesta('No se mezclan', 'Cada combinación trae su φ. Si mayoras con 1,2 y 1,6 y reduces el cortante con 0,85, te regalas un 13 % de resistencia que no existe.', PI + 'columnas-t.png'),
 'C-MEMORIA-12': comenta('MEMORIA', 'y te mando la plantilla de memoria de cálculo gratis.', RH + 'manos-plano-B.jpg'),
 # 13-dic · honorarios
 'P-02': pregunta('¿Cuántas rondas de revisión incluyes en tu cotización?', ['Ninguna', 'Una', 'Dos', 'Las que pidan'], PI + 'contrato-t.png'),
 'R-02': respuesta('Cotiza por entregable', 'Deja escritas las rondas incluidas y ponle precio a la siguiente antes de firmar. Si respondiste 4, ahí se te va la plata.', PI + 'contrato-t.png',
                   extra="<p class='sub'>Comenta <b class='a'>COTIZA</b> en el carrusel de hoy y te mando el cotizador de honorarios.</p>"),
 # 14-dic · deflexiones
 'P-03': pregunta('Correas de una nave sin cielo raso, carga viva: ¿qué límite de deflexión usas?', ['L/180', 'L/240', 'L/360'], RH + 'historia-3-portico-nave.png'),
 'R-03': respuesta('Es la 1: L/180', 'Con carga viva, L/180 (y L/120 con carga total), según el IBC 2021, tabla 1604.3. Con L/360 «por seguridad» sobredimensionas las correas.', RH + 'historia-3-portico-nave.png', perfil=False,
                   extra="<div class='perfil' style='align-self:flex-start;text-align:left'>El sábado 19 sale el carrusel con todos los límites 👉 <b>@design_modeling_dg</b></div>"),
 'C-TEST': comenta('TEST', 'y te mando el test de nivel BIM: 20 preguntas, 5 minutos.', RH + 'historia-6-edificio-wireframe.png', donde='en cualquier post del perfil'),
 # 15-dic · ratios
 'D-01': dentro('La herramienta de las 5 verificaciones', f"<div class='web' style='width:560px;height:720px'><img style='width:100%;height:100%;object-fit:cover;object-position:top' src='{u(S + '/campus/verificaciones-acero.png')}'></div>", RH + 'perfil-acero-A.jpg', 'Antes de dar por buena una nave.'),
 'C-ACERO-15': comenta('ACERO', 'y te mando las 5 verificaciones que hago antes de dar por buena una nave.', RH + 'perfil-acero-B.jpg', donde='en el reel de hoy'),
 # 16-dic · MCP
 'P-04': pregunta('¿Tu IA te dice de dónde sacó el método?', ['Sí', 'Nunca'], RH + 'manos-plano-A.jpg'),
 # 17-dic
 'C-MEMORIA-17': comenta('MEMORIA', 'y te mando la plantilla de memoria de cálculo, para que no te la devuelvan por la escritura.', RH + 'manos-plano-B.jpg', donde='en el post del sábado 12'),
 # 18-dic · regalo
 'P-05': pregunta('¿A quién le regalarías un curso esta Navidad?', ['A un colega', 'A mi equipo', 'A mí mismo 😅'], PI + 'regalos-t.png'),
 'D-02': dentro('Así se regala un curso', "<div class='opts'>" + ''.join(f"<div class='blq'><i>{i}</i>{t}</div>" for i, t in enumerate(['Eliges el curso a $46.50', 'Pones el correo de quien lo recibe', 'Le llega el acceso directo', 'Certificado al terminar'], 1)) + "</div>", PI + 'regalos-t.png', '40 cursos · hasta el 5 de enero'),
 # 19-dic · entrepiso
 'P-06': pregunta('Vigas de entrepiso, carga viva: ¿qué límite usas?', ['L/180', 'L/360'], PI + 'viga-t.png'),
 'R-06': respuesta('L/360', 'Con L/180 la viga vibra y fisura los acabados. Todos los límites (IBC 2021, tabla 1604.3) están en el carrusel de hoy.', PI + 'viga-t.png'),
 'C-ACERO-19': comenta('ACERO', 'y te mando las 5 verificaciones que hago antes de dar por buena una nave.', RH + 'perfil-acero-B.jpg', donde='en el carrusel de hoy'),
 # 20-dic · niveles
 'P-07': pregunta('¿Revisas niveles duplicados antes de entregar un modelo?', ['Siempre', 'Nunca', '¿Eso pasa?'], RH + 'historia-6-edificio-wireframe.png'),
 'R-07': respuesta('Sí pasa', 'La IA encontró 3 niveles a la misma altura (8,70 m) en un modelo real. Míralo en el reel de hoy.', RH + 'historia-6-edificio-wireframe.png',
                   extra="<p class='sub'>Comenta <b class='a'>NIVEL</b> en el reel y te mando el test.</p>"),
 # 21-dic · conexión
 'P-08': pregunta('Conectaste la IA a Revit, le pediste que modelara y no hizo nada. ¿Por qué?', ['Está mal instalada', 'La conexión solo lee', 'Revit no deja'], RH + 'balanza-ia-ingenieria.jpg'),
 'R-08': respuesta('La 2: solo lee', 'La que mostramos en vivo (ChatGPT + pyRevit + un MCP de código abierto) consulta el modelo: no crea, no mueve, no borra. Ojo: el conector oficial de Autodesk para Revit 2027.2 ya tiene una versión que sí edita.', RH + 'balanza-ia-ingenieria.jpg',
                   extra="<p class='sub'>Comenta <b class='a'>GUIA</b> en el carrusel de hoy y te mando la guía Revit + IA.</p>"),
 # 22-dic · Revit vs BIM
 'R-09': respuesta('Revit ≠ BIM', 'Revit es el programa. BIM es saber qué información lleva cada elemento, quién la usa y cuándo se entrega.', BR + 'revit/revit-13-planos.jpg'),
 # 23-dic · qué curso
 'P-10': pregunta('¿Qué haces todos los días? A mediodía te digo qué curso te toca', ['Arquitecto', 'Ingeniero civil', 'Dibujante'], PI + 'edif-t.png'),
 'R-10': respuesta('Tu curso', '1 → Diseño y Modelado BIM aplicado a Arquitectura · 2 → Diseño Estructural en Hormigón Armado en Edificaciones · 3 → AutoCAD 2D o Planos Estructurales con BIM.', PI + 'edif-t.png', perfil=False,
                   extra="<div class='precio'><b>$46.50</b><s>$154.99</s></div>"),
 'D-04': dentro('El campus: en la web y en el celular', f"<div class='phone'><img src='{u(C + 'app-inicio.png')}'><img src='{u(C + 'app-ruta.png')}'></div>", PI + 'edif-t.png', 'Avanzas a tu ritmo, con tu racha y tus logros.'),
 'C-NAV-1': comenta('NAVIDAD', 'y te mandamos los 40 cursos a $46.50 (antes $154.99). Hasta el 5 de enero a las 23:59.', None, donde='en el post de hoy', naranja=True, perfil=False, det='Último día hábil antes de Navidad 🎄'),
 # 24, 25, 31, 1 · saludos
 'S-01': saludo(F + 's01.jpg', 'Feliz Nochebuena de parte de todo el equipo de Design Modeling Academy 🎄'),
 'S-02': saludo(F + 's02.jpg', 'Feliz Navidad 🎄 Gracias por este año con nosotros.'),
 'S-03': saludo(F + 's03.jpg', 'Gracias por este 2026. Nos vemos en enero con más BIM e IA 🥂'),
 'S-04': saludo(F + 's04.jpg', 'Feliz 2027 de parte de todo el equipo de Design Modeling Academy ✨'),
 # 26-dic · doble trabajo
 'P-11': pregunta('¿Cuántas horas a la semana se te van en volver a medir?', ['Menos de 2', 'De 2 a 5', 'Más de 5'], BR + 'autocad/autocad-01-planos.jpg'),
 'R-11': respuesta('Una sola vez', 'En un modelo BIM la cantidad sale del mismo elemento que dibujas: cambias el muro y la tabla se actualiza. Te lo contamos en el carrusel de hoy.', BR + 'autocad/autocad-01-planos.jpg'),
 # 27-dic · zapata
 'P-12': pregunta('¿Dónde revisas el cortante en una dirección de tu zapata?', ['En la cara de la columna', 'A d de la cara', 'A d/2 de la cara'], RH + 'historia-4-zapata-armadura.png'),
 'R-12': respuesta('La 2: a d', 'El punzonamiento va a d/2 y la flexión, en la cara de la columna (ACI 318-19; revisa tu norma local). Las 5 medidas, en el reel de hoy.', RH + 'historia-4-zapata-armadura.png'),
 'C-ZAPATA': comenta('ZAPATA', 'y te mando la calculadora de zapatas gratis: revisa el cortante y el punzonamiento por ti.', BR + 'revit/revit-21-zapatas.jpg', donde='en el reel de hoy'),
 # 28-dic · certificado y Navidad
 'D-05': dentro('Al terminar, tu certificado', f"<div class='cert'><img src='{u(C + 'certificado-design-modeling.png')}'></div>", PI + 'edif-t.png', 'Certificado de Design Modeling DG S.A.S.', kick='Así termina tu curso'),
 'C-NAV-2': comenta('NAVIDAD', 'y te mandamos el enlace: 40 cursos a $46.50 (antes $154.99) hasta el 5 de enero.', None, donde='en el post de hoy', naranja=True, perfil=False, det='Quedan 8 días 🎁'),
 # 29-dic · coordinar
 'P-13': pregunta('¿Cuántos choques llevaste a tu última reunión de coordinación?', ['Menos de 50', 'De 50 a 300', 'Más de 300', 'Todavía no coordino'], RH + 'esquema-contexto-proceso-solucion.jpg'),
 'R-13': respuesta('Lleva menos, decide más', 'Filtra con tolerancias, agrupa por nivel y sistema, y lleva a la mesa solo lo que necesita una decisión, con responsable y fecha.', RH + 'esquema-contexto-proceso-solucion.jpg'),
 'C-NIVEL-29': comenta('NIVEL', 'y te mando el test para ver si ya estás listo para coordinar.', BR + 'revit/revit-06-planos.jpg', donde='en el carrusel de hoy'),
 # 30-dic · varilla
 'P-14': pregunta('Sin tabla: ¿cuánto pesa una varilla de 12 mm y 12 m?', ['8 kg', '10,66 kg', '12 kg'], BR + 'revit/revit-17-armado.jpg'),
 'R-14': respuesta('La 2: 10,66 kg', '0,888 kg/m × 12 m = 10,66 kg. El peso por metro es 0,00617 × d² (d en mm).', BR + 'revit/revit-17-armado.jpg', perfil=False),
 # 2-ene · cursos
 'P-15': pregunta('¿Cuántos cursos de Revit hiciste en 2026?', ['Ninguno', 'Uno', 'Tres o más'], RH + 'reloj-arena-A.jpg'),
 'R-15': respuesta('Botones no bastan', 'Un proyecto se entrega con un orden: qué se modela, con qué información y para quién. El Diplomado BIM es grabado: empiezas hoy.', RH + 'reloj-arena-A.jpg',
                   extra="<p class='sub'>Comenta <b class='a'>DIPLOMADO</b> en el post de hoy y te mando gratis el primer módulo.</p>"),
 # 3-ene · Máster
 'P-16': pregunta('¿En qué bloque te ves empezando 2027?', ['Modelado', 'Coordinación', 'Gestión', 'IA'], RH + 'cuatro-puertas.jpg'),
 'R-16': page(f"<div class='raya'></div><div class='kick'>Testimonio real</div><h1 style='font-size:88px' class='a'>“La mejor decisión que he tomado en mi formación profesional”</h1><div class='quien'><img src='{u(PI + 'albino.jpg')}'><div><b>Albino Piñeiro</b><span>Egresado del Diplomado BIM</span></div></div><p class='sub' style='font-size:46px'>Su siguiente paso: el Máster por bloques. La cohorte empieza en febrero. Comenta <b class='a'>MÁSTER</b> en el post de hoy y agendamos 20 minutos.</p>{YA}", RH + 'cuatro-puertas.jpg', fuerte=1),
 # 4-ene · último día
 'P-17': pregunta('Mañana vuelven los jefes 😬 ¿Llegas a enero sabiendo lo mismo que en diciembre?', ['Sí 😬', 'No, ya me puse al día'], PI + 'edif-t.png'),
 'C-NAV-3': comenta('NAVIDAD', 'y te mandamos el enlace: 40 cursos a $46.50 (antes $154.99). Hasta mañana martes 5 de enero a las 23:59.', None, donde='en el post de hoy', naranja=True, perfil=False, det='Últimas horas ⏳'),
}
# Cierres de los videos de Navidad (3 s al final) y fondos de los cortes de Gabriel
P['C-NAV-V'] = comenta('NAVIDAD', 'y te mandamos los 40 cursos a $46.50 (antes $154.99). Hasta el 5 de enero.', None, donde='en cualquier post del perfil', naranja=True, perfil=False)

for k, v in P.items():
    open(f'{OUT}/{k}.html', 'w').write(v)
print(len(P), 'cuadros')
