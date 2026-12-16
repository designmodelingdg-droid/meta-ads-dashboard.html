#!/usr/bin/env python3
"""Revisa la programación de GoHighLevel contra las reglas de publicación de DMA.

Uso:  python3 scripts/revisar_programacion.py salida1.json [salida2.json ...] [--media]

Cada archivo es la respuesta de get-posts (MCP de GHL) tal cual, o solo la lista
de posts. Lee todo, quita duplicados (gana la versión más nueva) y lista lo que rompe una regla. Solo lee:
no cambia nada en GHL. Las horas se muestran en Ecuador (UTC−5).

Reglas (de Dayana):
  R1  Instagram: máximo 1 publicación de feed (post/reel/carrusel) por día.
  R2  LinkedIn: máximo 2 por página al día y al menos 3 h entre una y otra.
  R3  Una historia que sale a los 5–15 min de un post (la que lo anuncia) tiene
      que tener ese post el mismo día y antes.
  R4  Nada de la palabra «real» en textos públicos (salvo dentro de una cita «…» de un alumno).
  R5  Sin precios en posts orgánicos (el Máster nunca; Acero solo en pauta y correo).
  R6  Textos que anuncian un evento («cerramos», «termina», «mañana», «últimas horas»)
      o una fecha que no ha pasado: se listan para confirmar que coinciden con el día
      de salida (así salió antes de tiempo el cierre del UEES el 10-dic-2026).
  R7  El mismo texto dos veces en la misma red en menos de 30 días.
  R8  (--media) Cada imagen o video responde 200.
  R9  TikTok: el video tiene que estar en la biblioteca de GHL (files.leadconnectorhq.com);
      con otro dominio TikTok lo rechaza («couldn't verify the domain»).
"""
import json, re, sys, datetime, collections, urllib.request

EC = datetime.timedelta(hours=-5)
RED = {'17841404048578200': 'Instagram', '101355061550758': 'Facebook',
       '25120694487568607': 'Threads', '000we7j6': 'TikTok', 'UCXsKE2h': 'YouTube',
       '65456800': 'LinkedIn Academy', '98810392': 'LinkedIn DG'}
MESES = 'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre'


def red(acc):
    for k, v in RED.items():
        if k in acc:
            return v
    return '?'


def cargar(rutas):
    vistos = {}
    for r in rutas:
        d = json.load(open(r))
        if isinstance(d, dict):
            d = d.get('data', d)
            d = d.get('results', d)
            d = d.get('posts', d)
        for p in d:
            if p.get('deleted') or p.get('status') not in (None, 'scheduled', 'published'):
                continue
            previo = vistos.get(p['_id'])
            if not previo or (p.get('updatedAt') or '') >= (previo.get('updatedAt') or ''):
                vistos[p['_id']] = p  # si un post viene en dos archivos, gana el más nuevo
    filas = []
    for p in vistos.values():
        fecha = p.get('scheduleDate') or p.get('publishedAt') or p.get('displayDate')
        t = datetime.datetime.fromisoformat(fecha.replace('Z', '+00:00')) + EC
        es_hist = p.get('type') == 'story' or (p.get('instagramPostDetails') or {}).get('type') == 'story'
        for acc in p.get('accountIds', []):
            filas.append(dict(id=p['_id'], t=t, dia=t.date(), red=red(acc), historia=es_hist,
                              texto=(p.get('summary') or '').strip(), media=p.get('media') or []))
    return sorted(filas, key=lambda f: f['t'])


def corto(f):
    return f"{f['t']:%a %d-%m %H:%M} · {f['red']} · {f['id']} · «{f['texto'][:60].replace(chr(10), ' ')}»"


def revisar(filas, media=False):
    fallas = collections.defaultdict(list)
    # R1
    ig = collections.defaultdict(list)
    for f in filas:
        if f['red'] == 'Instagram' and not f['historia']:
            ig[f['dia']].append(f)
    for dia, fs in ig.items():
        if len(fs) > 1:
            fallas['R1 · más de 1 post de feed en Instagram el mismo día'].append(
                f"{dia:%a %d-%m}: " + ' | '.join(corto(x) for x in fs))
    # R2
    li = collections.defaultdict(list)
    for f in filas:
        if f['red'].startswith('LinkedIn'):
            li[(f['red'], f['dia'])].append(f)
    for (pag, dia), fs in li.items():
        if len(fs) > 2:
            fallas['R2 · más de 2 posts al día en una página de LinkedIn'].append(
                f"{pag} {dia:%a %d-%m}: {len(fs)} posts → " + ' | '.join(f"{x['t']:%H:%M} {x['id']}" for x in fs))
        for a, b in zip(fs, fs[1:]):
            if (b['t'] - a['t']) < datetime.timedelta(hours=3):
                fallas['R2 · posts de LinkedIn a menos de 3 h'].append(f"{pag}: {corto(a)}  →  {b['t']:%H:%M} {b['id']}")
    # R3
    for f in filas:
        if f['red'] == 'Instagram' and f['historia']:
            previos = [x for x in filas if x['dia'] == f['dia'] and not x['historia'] and x['red'] in ('Instagram', 'Facebook', 'Threads', 'LinkedIn Academy')
                       and datetime.timedelta(0) <= f['t'] - x['t'] <= datetime.timedelta(minutes=15)]
            # Una historia que sigue a otra historia (la tanda diaria de 10:15) no anuncia un post.
            en_tanda = any(x is not f and x['red'] == f['red'] and x['historia'] and x['dia'] == f['dia']
                           and datetime.timedelta(0) < f['t'] - x['t'] <= datetime.timedelta(minutes=5) for x in filas)
            if f['t'].minute % 5 == 0 and f['t'].minute not in (0, 30) and not previos and not en_tanda:
                fallas['R3 · historia de anuncio sin su post justo antes'].append(corto(f))
    # R4, R5, R6
    vistos_txt = set()
    for f in filas:
        tx = f['texto']
        if not tx or (f['id'], 'txt') in vistos_txt:
            continue
        vistos_txt.add((f['id'], 'txt'))
        sin_citas = re.sub(r'«[^»]*»', '', tx)  # las citas textuales de alumnos no se tocan
        if re.search(r'\breal(es)?\b', sin_citas, re.I):
            fallas['R4 · usa la palabra «real»'].append(corto(f))
        if re.search(r'(US\$|USD|\$\s?\d)', tx):
            fallas['R5 · lleva un precio'].append(corto(f))
        avisos = sorted(set(x.lower() for x in re.findall(
            r'\b(mañana|ayer|esta semana|este (?:lunes|martes|miércoles|jueves|viernes|sábado|domingo)|hoy (?:cerramos|termina|terminó|empieza|arranca|lanzamos|estrenamos)|cerramos|cerró|terminó|termina|últimas horas|último día)\b', tx, re.I)))
        for dd, mm in re.findall(r'\b(\d{1,2}) de (%s)\b' % MESES, tx, re.I):
            mes = MESES.split('|').index(mm.lower()) + 1
            anio = f['t'].year + (1 if mes < f['t'].month - 6 else 0)
            try:
                fecha_txt = datetime.date(anio, mes, int(dd))
            except ValueError:
                continue
            if fecha_txt >= f['dia'] - datetime.timedelta(days=1):
                avisos.append(f'{dd} de {mm} (sale el {f["dia"]:%d-%m})')
        if avisos:
            fallas['R6 · habla de un evento o fecha: confirmar que coincide con el día de salida'].append(
                corto(f) + '  ← ' + ', '.join(avisos))
    # R7
    por_red = collections.defaultdict(list)
    for f in filas:
        if f['texto'] and not f['historia']:
            por_red[(f['red'], f['texto'][:120])].append(f)
    for (r, _), fs in por_red.items():
        ids = {x['id'] for x in fs}
        if len(ids) > 1 and (fs[-1]['t'] - fs[0]['t']) < datetime.timedelta(days=30):
            fallas['R7 · mismo texto repetido en la misma red'].append(' | '.join(corto(x) for x in fs))
    # R9
    for f in filas:
        if f['red'] == 'TikTok':
            for m in f['media']:
                u = m.get('url') or ''
                if u and 'files.leadconnectorhq.com' not in u:
                    fallas['R9 · TikTok con video fuera de la biblioteca de GHL'].append(corto(f) + '  ← ' + u.split('/')[2])
    # R8
    if media:
        urls = {m.get('url') for f in filas for m in f['media'] if m.get('url')}
        for u in sorted(urls):
            try:
                req = urllib.request.Request(u, method='HEAD', headers={'User-Agent': 'Mozilla/5.0'})
                code = urllib.request.urlopen(req, timeout=20).status
            except Exception as e:
                code = getattr(e, 'code', str(e)[:40])
            if code != 200:
                fallas['R8 · archivo que no carga'].append(f"{code} · {u}")
    return fallas


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    filas = revisar_filas = cargar(args)
    fallas = revisar(filas, media='--media' in sys.argv)
    dias = sorted({f['dia'] for f in filas})
    print(f"Revisadas {len({f['id'] for f in filas})} publicaciones ({len(filas)} salidas por red)"
          + (f", del {dias[0]:%d-%m} al {dias[-1]:%d-%m}" if dias else ''))
    if not fallas:
        print('Sin fallas.')
    for regla in sorted(fallas):
        print(f"\n{regla} ({len(fallas[regla])})")
        for x in fallas[regla]:
            print('  -', x)
    sys.exit(1 if any(k[:2] in ('R1', 'R2', 'R3', 'R4', 'R5', 'R7', 'R8', 'R9') for k in fallas) else 0)
