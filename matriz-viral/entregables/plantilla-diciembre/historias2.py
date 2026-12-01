#!/usr/bin/env python3
"""Historias 1080x1920 v2 (26-nov): cada cuadro con foto de fondo + velo azul, titular de la casa
y el sticker dibujado como maqueta. uso: historias2.py [--limpio] → fix/hist/<id>-<n>.html + manifest.json
--limpio: mismas láminas sin la maqueta del sticker (para publicar y poner el sticker real encima).

Regla del 1-dic-2026 (Dayana): un cuadro que muestra o anuncia un post NUNCA lleva un botón dibujado
(«Toca para ver la publicación», «Ver post», triángulo de play, flechas de botón): por API no se puede
poner el sticker que enlaza al post y el botón no hace nada. En su lugar lleva texto:
  «Ya está en nuestro perfil 👉 @design_modeling_dg»  (el cuadro sale después del post: 10:15 si el post es a las 10:00)
  «Sale hoy a las 10:00 en nuestro perfil 👉 @design_modeling_dg»  (si por algo tiene que salir antes)
  o, si el post es de otro día, la opción perfil='Sale el domingo 13 a las 10:00 en nuestro perfil 👉 @design_modeling_dg'.
La hora la pone scripts/programador/plan.py. Carpeta de trabajo (bancos, portadas): HIST_TRABAJO."""
import json, os, re, html, sys
P = os.path.dirname(os.path.abspath(__file__))
S = os.environ.get('HIST_TRABAJO', '/tmp/claude-0/-home-user-meta-ads-dashboard-html/05f669de-6191-5810-b979-eadda86d755b/scratchpad')
PL = S + '/plantilla/'  # fuentes y fotos finales de la sesión de diciembre
FX = S + '/fix/'
R = '/home/user/meta-ads-dashboard.html/matriz-viral/matriz/'
LIMPIO = '--limpio' in sys.argv
OUT = os.environ.get('HIST_SALIDA') or FX + ('hist-limpio' if LIMPIO else 'hist'); os.makedirs(OUT, exist_ok=True)
cal = json.load(open(R + 'calendario-diciembre.json'))
g = {p['id']: p for p in json.load(open(R + 'guiones-completos.json'))['piezas']}
BANK = {l.split()[0]: l.split()[1] for l in open(FX + 'list.txt') if l.strip()}
esc = html.escape


def src(p):
    if isinstance(p, int): p = BANK['%02d' % p]
    return 'file://' + (p if p.startswith('/') else os.path.join(P, p))


FEED = FX + 'feed/'; FIN = PL + 'final/'
RUTA = FX + 'ruta/ruta-frame.jpg' if os.path.exists(FX + 'ruta/ruta-frame.jpg') else 44
GAB = FX + 'gabriel-cara.jpg'
YT6 = S + '/yt/build/gfx/thumb_yt6-1880-muros.jpg'

# (n, tipo, opciones). Solo los cuadros que se producen ahora.
# 1-dic: el cuadro 1 del 16-dic muestra el carrusel del conector MCP (post del día, sale a las 10:15).
F = {
 'dic-hist-1201': [(1, 'repost', dict(cover=FEED + 'p01-1.jpg')), (2, 'texto', dict(bg=25, stk='auto')), (3, 'cierre', dict(bg=13))],
 'dic-hist-1202': [(1, 'reel', dict(img=11, stk='auto')), (2, 'texto', dict(bg=4, stk='auto')), (3, 'cierre', dict(bg=11))],
 'dic-hist-1203': [(1, 'gabriel', dict(tit='¿Cuántos proyectos de acero rechazaste este año?')), (2, 'mark', {}), (3, 'cierre', dict(bg=10))],
 'dic-hist-1204': [(1, 'repost', dict(cover=FEED + 'testimonio-acero-v2.jpg'))],
 'dic-hist-1207': [(1, 'repost', dict(cover=S + '/cambios30/final/dic-cuantia-l1-v30.jpg')), (2, 'texto', dict(bg=11, stk='auto')), (3, 'cajaresp', dict(bg=26, fuerte=1)), (4, 'cierre', dict(bg=25))],
 'dic-hist-1208': [(1, 'reel', dict(img=35, stk='auto')), (2, 'texto', dict(bg=35, fuerte=.14, kicker='Los 3 orígenes de Revit')), (3, 'cierre', dict(bg=13))],
 'dic-hist-1209': [(1, 'repost', dict(cover=S + '/corr/memoria-post.jpg', w=600))],
 'dic-hist-1210': [(1, 'gabriel', dict(tit='No te falta Revit. Te falta otra cosa.')), (2, 'ruta', dict(bg=RUTA)), (3, 'cierre', dict(bg=42))],
 'dic-hist-1211': [(1, 'repost', dict(cover=FEED + 'honor-1.jpg', perfil='Sale el domingo 13 a las 10:00 en nuestro perfil 👉 <b>@design_modeling_dg</b>'))],
 'dic-hist-1214': [(1, 'repost', dict(cover=FEED + 'deflex-1.jpg', perfil='Sale el sábado 19 a las 10:00 en nuestro perfil 👉 <b>@design_modeling_dg</b>')), (3, 'cajaresp', dict(bg=10))],
 'dic-hist-1215': [(1, 'reelgab', dict(stk='auto')), (2, 'texto', dict(bg=14)), (3, 'cierre', dict(bg=7))],
 # 1-dic (Dayana: «Sí, entonces cambio los cuadros 2 y 3»): la historia entera es del conector MCP. Cuadro 2 = encuesta
 # a mano (se publica la versión --limpio y Dayana pone el sticker real); cuadro 3 = «Comenta MCP en el carrusel», sin botón
 # ni caja de respuesta (las respuestas a historias no pasan por OpenReply). Facebook lleva su versión: ahí OpenReply no
 # contesta y el carrusel de Facebook trae el enlace directo.
 'dic-hist-1216': [(1, 'repost', dict(cover=FEED + 'mcp-1.jpg')), (2, 'texto', dict(bg=25, stk='auto', kicker='Le pediste que revise tu plano…')),
                   (3, 'comenta', dict(bg=43, palabra='MCP', sub='en el carrusel y te mando el enlace para pedir el conector gratis.', det='20 guías de cálculo, BIM y planos de Design Modeling Academy para tu Claude (también en el plan gratis) o tu ChatGPT (Pro, Business y Enterprise/Edu, en la web)')),
                   (3, 'comenta', dict(bg=43, sufijo='-facebook', tit='Pide el conector gratis', sub='El enlace está en el carrusel de hoy, en la página de Design Modeling Academy.', perfil='', det='20 guías de cálculo, BIM y planos de Design Modeling Academy para tu Claude (también en el plan gratis) o tu ChatGPT (Pro, Business y Enterprise/Edu, en la web)'))],
 'dic-hist-1217': [(1, 'gabriel', dict(tit='¿Cuántas veces te devolvieron un cálculo que estaba bien?'))],
 'dic-hist-1218': [(1, 'texto', dict(bg=32, stk='auto')), (2, 'yt', dict(thumb=YT6, tit='Le preguntamos a un modelo cuántos muros tiene (y lo comprobamos)')), (3, 'texto', dict(bg=42, kicker='Horario de fiestas'))],
 'dic-hist-1221': [(1, 'repost', dict(cover=FIN + 'doble/doble-1.jpg', stk='auto')), (2, 'cierre', dict(bg=44))],
 'dic-hist-1223': [(1, 'reel', dict(img='/home/user/meta-ads-dashboard.html/recursos/img/historias/historia-12-muro-contencion.png', tag='REEL PARA GUARDAR')), (2, 'cierre', dict(bg=11))],
 'dic-hist-1228': [(1, 'repost', dict(cover=FIN + 'coord/coord-1.jpg', stk='auto')), (2, 'cierre', dict(bg=45, fuerte=1))],
 'dic-hist-1229': [(2, 'yt', dict(thumb=FX + 'ws-frame.jpg', thumb_pos='center 14%', tit='La IA encontró 3 niveles a la misma altura'))],
 'dic-hist-1230': [(1, 'repost', dict(cover=FEED + 'peso-varilla-v2.jpg'))],
 'ene-hist-0104': [(1, 'repost', dict(cover=FIN + 'posts/post-obj-cursos.jpg', stk='auto')), (2, 'cierre', dict(bg=43))],
 'ene-hist-0105': [(1, 'gabriel', dict(tit='En 2027, deja de ser el que modela')), (2, 'albino', dict(bg=RUTA, fuerte=1)), (3, 'cierre', dict(bg=13))],
 'ene-hist-0106': [(1, 'repost', dict(cover=FIN + 'posts/post-testimonio-master.jpg'))],
}

CSS = """
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden}
body{font-family:'Oswald',sans-serif;position:relative;color:#F7F2EA;background:#0A1A33}
.bg{position:absolute;inset:-40px;background-size:cover;background-position:center}
.velo{position:absolute;inset:0}
header{position:absolute;top:236px;left:80px;display:flex;align-items:center;gap:22px;z-index:3}
header img.dg{height:88px} header i{width:2px;height:74px;background:rgba(255,255,255,.4)} header img.atc{height:74px}
.zona{position:absolute;left:80px;right:80px;top:380px;bottom:350px;display:flex;flex-direction:column;justify-content:center;z-index:2}
.zona>*{flex-shrink:0}
.raya{width:190px;height:8px;background:#E07A2E;margin-bottom:30px}
.kick{font-family:'Barlow Condensed','Oswald';font-weight:700;font-size:38px;letter-spacing:5px;text-transform:uppercase;color:#F2A65A;margin-bottom:18px}
h1{font-family:'Anton';font-weight:400;text-transform:uppercase;line-height:1.03;letter-spacing:.5px;text-shadow:0 4px 26px rgba(4,12,28,.8)}
h2{font-family:'Oswald';font-weight:600;line-height:1.14;text-shadow:0 4px 26px rgba(4,12,28,.85)}
.a{color:#F08A3C}
.sub{font-family:'Oswald';font-weight:500;font-size:52px;line-height:1.22;margin-top:30px;text-shadow:0 3px 20px rgba(4,12,28,.85)}
.pill{display:inline-block;margin-top:22px;background:#E07A2E;color:#fff;font-family:'Anton';font-size:140px;letter-spacing:3px;padding:10px 48px;border-radius:34px;text-transform:uppercase;box-shadow:0 22px 50px rgba(224,122,46,.4)}
.nota{font-family:'Barlow';font-weight:600;font-size:23px;color:rgba(255,255,255,.72);text-align:center;margin-top:16px;letter-spacing:.6px;text-transform:uppercase}
.stk{background:#fff;border-radius:40px;padding:34px 34px 38px;color:#16181d;font-family:'Montserrat';box-shadow:0 30px 70px rgba(0,0,0,.5);width:780px;align-self:center;margin-top:46px;transform:rotate(-1.5deg)}
.stk .q{font-weight:800;font-size:38px;text-align:center;line-height:1.16;margin-bottom:10px}
.opt{background:#EEEEF2;border-radius:24px;padding:24px 20px;font-weight:700;font-size:38px;text-align:center;margin-top:16px}
.stk.quiz{padding:0 0 22px;overflow:hidden}
.qh{background:linear-gradient(135deg,#E07A2E,#F2A65A);color:#fff;padding:32px 30px;font-weight:800;font-size:38px;text-align:center;line-height:1.15}
.qo{display:flex;align-items:center;gap:22px;margin:16px 26px 0;padding:18px 22px;border-radius:22px;background:#EEEEF2;font-weight:700;font-size:34px}
.qo i{flex:0 0 54px;height:54px;border-radius:50%;background:#fff;border:3px solid #cfd0d8;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:28px;color:#555}
.qo.ok{background:#2DBE60;color:#fff}.qo.ok i{border-color:#fff;color:#2DBE60}
.inp{background:#EEEEF2;border-radius:20px;padding:26px;color:#8b8c96;font-weight:600;font-size:34px;text-align:center;margin-top:18px}
.trk{position:relative;height:18px;border-radius:9px;background:linear-gradient(90deg,#E07A2E 0 62%,#E3E3E8 62%);margin:54px 20px 20px}
.trk span{position:absolute;left:62%;top:-44px;font-size:78px;transform:translateX(-50%)}
.ext{display:flex;justify-content:space-between;font-weight:700;font-size:30px;color:#666;padding:0 12px}
.lnk{align-self:center;margin-top:40px;display:inline-flex;align-items:center;gap:16px;background:#fff;border-radius:22px;padding:22px 36px;color:#1877F2;font-family:'Montserrat';font-weight:800;font-size:36px;box-shadow:0 20px 50px rgba(0,0,0,.45);transform:rotate(-1.5deg)}
.reply{margin-top:44px;border:3px solid rgba(255,255,255,.8);border-radius:999px;padding:24px 40px;font-family:'Montserrat';font-weight:700;font-size:36px;color:#fff;display:flex;justify-content:space-between;align-items:center;background:rgba(10,26,51,.45)}
.reply em{font-style:normal;font-weight:600;color:rgba(255,255,255,.75);font-size:30px}
.card{align-self:center;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6);border:5px solid #fff;transform:rotate(-2deg);margin-top:40px;position:relative;background:#0A1A33}
.card img{display:block;width:100%;height:100%;object-fit:cover}
.tag{position:absolute;left:18px;top:18px;background:#E07A2E;color:#fff;font-family:'Montserrat';font-weight:800;font-size:24px;letter-spacing:1px;padding:8px 16px;border-radius:10px}
.play{position:absolute;left:50%;top:50%;width:130px;height:130px;margin:-65px 0 0 -65px;border-radius:50%;background:rgba(10,26,51,.6);border:5px solid #fff}
.play:after{content:'';position:absolute;left:46px;top:32px;border-left:52px solid #fff;border-top:32px solid transparent;border-bottom:32px solid transparent}
.tap{align-self:center;margin-top:34px;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);border-radius:999px;padding:14px 34px;font-family:'Montserrat';font-weight:700;font-size:30px}
.ytc{align-self:center;width:880px;background:#fff;border-radius:26px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6);margin-top:44px;transform:rotate(-1.5deg);color:#16181d;font-family:'Montserrat'}
.ytc .th{position:relative;height:495px}.ytc .th img{width:100%;height:100%;object-fit:cover;display:block}
.ytp{position:absolute;left:50%;top:50%;width:150px;height:104px;margin:-52px 0 0 -75px;border-radius:28px;background:#FF0000}
.ytp:after{content:'';position:absolute;left:58px;top:28px;border-left:44px solid #fff;border-top:24px solid transparent;border-bottom:24px solid transparent}
.ytc .tx{padding:24px 30px 28px}.ytc b{display:block;font-weight:800;font-size:34px;line-height:1.2}.ytc span{display:block;margin-top:8px;font-weight:600;font-size:26px;color:#666}
.chip{align-self:flex-start;background:#E07A2E;color:#fff;font-family:'Montserrat';font-weight:800;font-size:34px;padding:14px 26px;border-radius:14px;letter-spacing:.5px}
.gfoto{align-self:center;width:520px;height:520px;border-radius:40px;overflow:hidden;border:6px solid #fff;box-shadow:0 30px 80px rgba(0,0,0,.6);margin:34px 0 10px;position:relative}
.gfoto img{width:100%;height:100%;object-fit:cover;display:block}
.gfoto u{position:absolute;right:14px;bottom:14px;text-decoration:none;background:rgba(10,26,51,.8);font-family:'Barlow';font-weight:600;font-size:22px;padding:6px 12px;border-radius:8px}
.lab{font-family:'Barlow Condensed','Oswald';font-weight:700;font-size:32px;letter-spacing:4px;text-transform:uppercase;color:#F2A65A;margin-top:26px}
.dice{font-family:'Oswald';font-weight:600;font-size:54px;line-height:1.16;margin-top:8px;text-shadow:0 4px 26px rgba(4,12,28,.85)}
.capt{align-self:flex-start;margin-top:12px;background:#fff;color:#111;font-family:'Montserrat';font-weight:800;font-size:38px;line-height:1.2;padding:12px 22px;border-radius:14px;max-width:920px}
.quien{display:flex;gap:28px;align-items:center;margin-top:40px}
.quien img{width:190px;height:190px;border-radius:50%;object-fit:cover;border:6px solid #E07A2E}
.quien b{display:block;font-weight:600;font-size:50px}.quien span{font-family:'Barlow';font-weight:600;font-size:32px;color:#C9D6EA}
.resp{background:rgba(10,26,51,.72);border:2px solid rgba(255,255,255,.28);border-radius:26px;padding:24px 28px;margin-top:22px}
.resp .p{display:inline-block;background:#fff;color:#16181d;font-family:'Montserrat';font-weight:800;font-size:28px;padding:10px 18px;border-radius:14px}
.resp .r{font-family:'Oswald';font-weight:500;font-size:36px;line-height:1.25;margin-top:14px;color:#DCE6F5}
.sec{margin-top:40px;background:rgba(10,26,51,.78);border:2px solid rgba(255,255,255,.3);border-radius:26px;padding:34px 34px 30px;font-family:'Montserrat'}
.lv{display:flex;align-items:baseline;gap:18px;font-weight:800;font-size:44px}.lv em{font-style:normal;font-weight:600;font-size:28px;color:#C9D6EA}
.lv.a{color:#F08A3C;border-bottom:4px solid #F08A3C;padding-bottom:6px}
.acab{height:64px;background:repeating-linear-gradient(45deg,rgba(240,138,60,.38) 0 10px,rgba(240,138,60,.14) 10px 20px);display:flex;align-items:center;justify-content:flex-end;padding-right:20px;font-weight:700;font-size:26px}
.lv.b{color:#fff;border-bottom:4px solid #fff;padding:8px 0 6px}
.losa{height:120px;background:repeating-linear-gradient(-45deg,rgba(255,255,255,.26) 0 6px,rgba(255,255,255,.08) 6px 16px);display:flex;align-items:center;justify-content:flex-end;padding-right:20px;font-weight:700;font-size:26px}
.blq{display:flex;align-items:center;gap:24px;background:rgba(10,26,51,.74);border:2px solid rgba(255,255,255,.28);border-radius:22px;padding:18px 24px;margin-top:16px;font-family:'Montserrat';font-weight:800;font-size:38px}
.blq i{flex:0 0 68px;height:68px;border-radius:50%;border:4px solid #F08A3C;color:#F08A3C;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:34px}
.blq.m{background:#E07A2E;border-color:#E07A2E}.blq.m i{border-color:#fff;color:#fff}
.limpio .stk,.limpio .lnk,.limpio .nota,.limpio .reply{visibility:hidden}
.det{font-family:'Barlow';font-weight:600;font-size:32px;line-height:1.3;color:#C9D6EA;margin-top:40px;text-shadow:0 3px 16px rgba(4,12,28,.9)}
.perfil{align-self:center;margin-top:36px;font-family:'Oswald';font-weight:500;font-size:44px;line-height:1.25;text-align:center;color:#F7F2EA;text-shadow:0 3px 20px rgba(4,12,28,.85)}.perfil b{font-weight:600;color:#F08A3C}
"""
FUENTES = ("file://" + PL + "fonts/local.css") if os.path.exists(PL + 'fonts/local.css') else "https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@700&family=Barlow:wght@500;600;700&family=Montserrat:wght@600;700;800&family=Oswald:wght@500;600;700&display=swap"
HEAD = "<!doctype html><html><head><meta charset='utf-8'><link rel='stylesheet' href='" + FUENTES + "'><style>" + CSS + "</style></head>"
YA = 'Ya está en nuestro perfil 👉 <b>@design_modeling_dg</b>'
def perfil(o): return f"<div class='perfil'>{o.get('perfil', YA)}</div>"
NOTA = "<div class='nota'>Maqueta · el sticker real se añade en Instagram</div>"


def titulo(t, peq=False):
    n = len(t); t = esc(t)
    if n <= 70 and not peq:
        return f"<h1 style='font-size:{124 if n <= 42 else 102}px'>{t}</h1>"
    size = 84 if n <= 110 else (70 if n <= 170 else 60)
    if peq: size = min(size, 66 if n <= 90 else 58)
    return f"<h2 style='font-size:{size}px'>{t}</h2>"


def velo(fuerte=0, plano=0):
    a = (fuerte if isinstance(fuerte, float) else .25) if fuerte else 0
    if plano:
        return f"<div class='velo' style='background:rgba(10,26,51,{.70 + a / 2})'></div>"
    c = lambda x: min(.93, x + a)
    return f"<div class='velo' style='background:linear-gradient(180deg, rgba(10,26,51,{c(.82)}) 0%, rgba(10,26,51,{c(.50)}) 26%, rgba(10,26,51,{c(.30)}) 60%, rgba(10,26,51,{c(.80)}) 100%)'></div>"


def sticker(s):
    if not s: return ''
    k = s[0]
    if k == 'poll':
        return "<div class='stk'>" + ''.join(f"<div class='opt'>{esc(o)}</div>" for o in s[1]) + "</div>" + NOTA
    if k == 'quiz':
        q = f"<div class='qh'>{esc(s[1])}</div>" if s[1] else "<div class='qh'>¿Cuál es la correcta?</div>"
        o = ''.join(f"<div class='qo{' ok' if ok else ''}'><i>{'ABCD'[i]}</i><span>{esc(t)}{' ✓' if ok else ''}</span></div>" for i, (t, ok) in enumerate(s[2]))
        return f"<div class='stk quiz'>{q}{o}</div>" + NOTA
    if k == 'caja':
        return "<div class='stk'><div class='q'>Cuéntamelo aquí 👇</div><div class='inp'>Escribe algo…</div></div>" + NOTA
    if k == 'slider':
        return f"<div class='stk'><div class='trk'><span>{s[3]}</span></div><div class='ext'><b>{s[1]}</b><b>{s[2]}</b></div></div>" + NOTA
    return ''



def parse_stk(s):
    s = (s or '').strip(); u = s.upper()
    if u.startswith('ENCUESTA'):
        return ('poll', re.findall(r'«([^»]+)»', s))
    if u.startswith('QUIZ'):
        r = s.split(':', 1)[1].strip(); q = None
        m = re.match(r'«([^»]*\?)»\s*(.*)$', r)
        if m: q, r = m.group(1), m.group(2)
        ops = []
        for x in r.split(' / '):
            ok = '✅' in x; x = x.replace('✅', '').strip().strip('«»').strip()
            x = re.sub(r'»$', '', re.sub(r'^«', '', x)).strip()
            if x: ops.append((x, ok))
        return ('quiz', q, ops)
    if u.startswith('CAJA'):
        return ('caja',)
    if u.startswith('SLIDER'):
        m = re.search(r'de\s+(\S+)\s+a\s+([^»]+)', s)
        return ('slider', m.group(1) if m else '0', m.group(2).strip() if m else '+', '🧩')
    return None


def page(body, bg, fuerte=0, blur=0, plano=0, just='center', pos='center'):
    b = f"<div class='bg' style=\"background-image:url('{src(bg)}');background-position:{pos};{'filter:blur(26px);' if blur else ''}\"></div>"
    hdr = f"<header><img class='dg' src='{src('dg-blanco.png')}'><i></i><img class='atc' src='{src('atc-wht.png')}'></header>"
    return HEAD + f"<body class='{'limpio' if LIMPIO else ''}'>{b}{velo(fuerte, plano)}{hdr}<div class='zona' style='justify-content:{just}'>{body}</div></body></html>"


man = {}
for e in cal['grupos'][4]['calendario']:
    pid = e['id']; hs = {h['n']: h for h in (g[pid].get('historias') or [])}
    frames = []
    for n, tipo, o in F.get(pid, []):
        h = hs[n]; t = h.get('texto') or ''; s = h.get('sticker') or ''
        stk = parse_stk(s) if o.get('stk') == 'auto' else o.get('stk'); nota = f"Cuadro {n}"
        if not stk and o.get('stk') != 'auto' and parse_stk(s): print('AVISO sticker no previsto', pid, n, s)
        if o.get('stk') == 'auto' and not stk: print('AVISO sin sticker', pid, n, s)
        if tipo == 'repost':
            w = 470 if stk else o.get('w', 640)
            body = f"<div class='raya'></div>{titulo(t, peq=True)}<div class='card' style='width:{w}px;height:{int(w * 1.25)}px'><img src='{src(o['cover'])}'></div>" + (sticker(stk) if stk else perfil(o))
            f = page(body, o['cover'], blur=1, plano=1)
            nota += ' · repost de la portada del día (la publicación real se comparte en la historia)'
        elif tipo in ('reel', 'reelgab'):
            img = GAB if tipo == 'reelgab' else o['img']; w = (270 if stk[0] == 'quiz' else 380) if stk else 520
            tag = o.get('tag', 'REEL DE HOY · GABRIEL' if tipo == 'reelgab' else 'REEL DE HOY')
            body = f"<div class='raya'></div>{titulo(t, peq=True)}<div class='card' style='width:{w}px;height:{int(w * (1.3 if stk else 1.5))}px'><img src='{src(img)}'><span class='tag' style='{'top:auto;bottom:18px' if o.get('tagb') else ''}'>{tag}</span></div>" + (sticker(stk) if stk else perfil(o))
            f = page(body, img, blur=1, plano=1)
            nota += ' · repost del reel del día (se comparte el reel real; esta lámina es la guía de cómo queda)'
        elif tipo == 'yt':
            body = f"<div class='raya'></div>{titulo(t, peq=True)}<div class='ytc'><div class='th'><img src='{src(o['thumb'])}' style='object-position:{o.get('thumb_pos', 'center')}'><span class='ytp'></span></div><div class='tx'><b>{esc(o['tit'])}</b><span>YouTube · Design Modeling Academy</span></div></div><div class='lnk'>🔗 VER EL VIDEO EN YOUTUBE</div>" + NOTA
            f = page(body, o['thumb'], blur=1, plano=1)
            nota += ' · video de YouTube con sticker de ENLACE'
        elif tipo == 'texto':
            k = f"<div class='kick'>{esc(o['kicker'])}</div>" if o.get('kicker') else ''
            body = f"<div class='raya'></div>{k}{titulo(t)}{sticker(stk)}"
            f = page(body, o['bg'], fuerte=o.get('fuerte', 0))
        elif tipo == 'cierre':
            m = re.search(r'«([^»]+)»', s); kw = m.group(1) if m else ''
            resto = re.sub(r'^Respóndeme\s+' + re.escape(kw) + r'\s*', '', t)
            body = f"<div class='raya'></div><h1 style='font-size:112px'>Respóndeme</h1><div><span class='pill'>{esc(kw)}</span></div><p class='sub'>{esc(resto)}</p><div class='reply'><span>{esc(kw)}</span><em>Enviar</em></div>" + NOTA.replace('el sticker real se añade en Instagram', 'así responde la persona a la historia')
            f = page(body, o['bg'], fuerte=o.get('fuerte', 0)); nota += f" · cierre con foto de fondo · se responde con «{kw}»"
        elif tipo == 'comenta':  # cierre que manda a comentar en el post (o, en Facebook, a su enlace); sin botón ni caja de respuesta
            cab = f"<h1 style='font-size:112px'>Comenta</h1><div><span class='pill'>{esc(o['palabra'])}</span></div>" if o.get('palabra') else f"<h1 style='font-size:118px'>{esc(o['tit'])}</h1>"
            pf = perfil(o).replace("class='perfil'", "class='perfil' style='align-self:flex-start;text-align:left'") if o.get('perfil') != '' else ''
            body = f"<div class='raya'></div>{cab}<p class='sub'>{esc(o['sub'])}</p>{pf}<p class='det'>{esc(o['det'])}</p>"
            f = page(body, o['bg'], fuerte=o.get('fuerte', 0)); nota += ' · cierre sin botón: manda a ' + ('comentar ' + o['palabra'] + ' en el post' if o.get('palabra') else 'pedirlo con el enlace del post') + (' · versión de Facebook' if o.get('sufijo') == '-facebook' else '')
        elif tipo == 'gabriel':
            body = f"<div class='chip'>🎥 GRABA GABRIEL · selfie 10-15 s</div><div class='gfoto'><img src='{src(GAB)}'><u>foto real de referencia</u></div><div class='lab'>Lo que dice a cámara</div><div class='dice'>«{esc(t)}»</div><div class='lab'>Título en pantalla</div><div class='capt'>{esc(o['tit'])}</div>"
            f = page(body, GAB, blur=1, plano=1)
            nota += ' · GUÍA DE GRABACIÓN: lo graba Gabriel (selfie 10-15 s); no es arte final'
        elif tipo == 'mark':
            body = f"<div class='raya'></div><div class='kick'>Testimonio real · Especialización en Acero</div><h1 style='font-size:104px' class='a'>“Ustedes han sido una gran solución”</h1><div class='quien'><img src='{src(FX + 'mark.jpg')}'><div><b>Mark</b><span>Ingeniero civil · alumno de la Especialización en Acero</span></div></div><p class='sub'>Se le disparaban los ratios de su modelo. Lo revisó en vivo con Gabriel: eran los apoyos.</p>"
            f = page(body, FX + 'mark-robot.jpg', fuerte=1)
            nota += ' · cita del alumno (Mark) con su foto real; en la historia puede ir encima el clip de 3 s del reel del 23-oct'
        elif tipo == 'albino':
            body = f"<div class='raya'></div><div class='kick'>Testimonio real</div><h1 style='font-size:92px' class='a'>“La mejor decisión que he tomado en mi formación profesional”</h1><div class='quien'><img src='{src('img/albino.jpg')}'><div><b>Albino Piñeiro</b><span>Egresado del Diplomado BIM</span></div></div><p class='sub'>Su siguiente paso: el Máster.</p>"
            f = page(body, o['bg'], fuerte=o.get('fuerte', 0))
            nota += ' · cita de Albino sobre el video de la ruta del Máster (el video va adjunto)'
        elif tipo == 'ruta':
            bl = ''.join(f"<div class='blq'><i>{i}</i>{b}</div>" for i, b in enumerate(['BIM Professional', 'BIM Coordination', 'BIM Management', 'BIM + IA'], 1))
            body = f"<div class='raya'></div><div class='kick'>Máster Internacional BIM + IA</div><h1 style='font-size:104px'>4 bloques <span class='a'>en orden</span></h1>{bl}<div class='blq m'><i>🎓</i>Máster · próxima cohorte: febrero</div><p class='sub' style='font-size:46px'>Empiezas por el que resuelve tu problema de hoy.</p>"
            f = page(body, o['bg'], fuerte=1)
            nota += ' · los 4 bloques del Máster (en la historia va el video RutaMaster-vertical; esta es la lámina fija)'
        elif tipo == 'nivel':
            body = f"<div class='raya'></div>{titulo(t)}<div class='sec'><div class='lv a'>▼ N+3,00 <em>piso terminado · arquitectura</em></div><div class='acab'>acabado · 5 cm</div><div class='lv b'>▼ N+2,95 <em>losa · estructura</em></div><div class='losa'>losa estructural</div></div>"
            f = page(body, o['bg'])
            nota += ' · foto de la losa con el esquema de los dos niveles'
        elif tipo == 'cajaresp':
            rs = ''.join(f"<div class='resp'><span class='p'>Pregunta {i} de la caja</span><div class='r'>Aquí va la respuesta de Gabriel en 2 líneas.</div></div>" for i in (1, 2, 3))
            body = f"<div class='raya'></div>{titulo(t)}{rs}<div class='nota'>Plantilla · se completa el lunes con las 3 mejores preguntas del viernes</div>"
            f = page(body, o['bg'], fuerte=o.get('fuerte', 0))
            nota += ' · PLANTILLA de respuestas de la caja (se llena el lunes)'
        if stk: nota += ' · sticker: ' + s
        fn = f"{pid}-{n}{o.get('sufijo', '')}"
        open(os.path.join(OUT, fn + '.html'), 'w').write(f)
        frames.append(dict(n=n, archivo=fn, nota=nota))
    man[pid] = frames
json.dump(man, open(os.path.join(OUT, 'manifest.json'), 'w'), ensure_ascii=False, indent=1)
import hashlib
print('huella', hashlib.md5(json.dumps({e['id']: g[e['id']].get('historias') for e in cal['grupos'][4]['calendario']}, ensure_ascii=False, sort_keys=True).encode()).hexdigest())
print(sum(len(v) for v in man.values()), 'cuadros')
