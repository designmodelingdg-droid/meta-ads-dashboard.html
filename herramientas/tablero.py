#!/usr/bin/env python3
"""Muestra lo que está a medias en las piezas (hechas sin programar, pauta sin montar, pendientes, fechas). Uso: python3 herramientas/tablero.py [--todo]

Lee matriz-viral/memoria/piezas.json. Sin --todo muestra solo lo que pide acción. Se corre al empezar el día y
antes de contestar cualquier pregunta sobre una pieza.
Origen: el 16-dic-2026 el reel motion del Copiloto estaba hecho y no estaba programado ni en pauta, y nadie lo dijo."""
import datetime as dt, json, os, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
datos = json.load(open(os.path.join(RAIZ, 'matriz-viral', 'memoria', 'piezas.json')))
hoy = dt.date.today()
todo = '--todo' in sys.argv

def fecha(s):
    try:
        return dt.date.fromisoformat(s)
    except (TypeError, ValueError):
        return None

avisos, al_dia = [], []
for p in datos['piezas']:
    o, pa = p.get('organico', {}), p.get('pauta', {})
    eo, ep = o.get('estado', '?'), pa.get('estado', '?')
    f = fecha(o.get('fecha'))
    lineas = []
    if eo in ('sin programar', 'sin hacer', 'a medias'):
        lineas.append(f'orgánico: {eo}')
    if eo == 'programado' and f and f < hoy:
        lineas.append(f'orgánico: estaba para el {f:%d-%b}; confirmar que salió y pasarlo a «publicado»')
    if eo == 'recordatorio' and f and f <= hoy + dt.timedelta(days=3):
        lineas.append(f'RECORDATORIO del {f:%d-%b}')
    if ep in ('falta montar', 'por decidir'):
        lineas.append(f'pauta: {ep}')
    if ep == 'en revisión':
        lineas.append('pauta: en revisión en Meta; confirmar aprobación')
    if eo == 'programado' and ep == 'no va' and p.get('versiones', {}).get('pauta'):
        lineas.append('tiene versión de pauta y no está en ninguna campaña: ¿va a pauta?')
    if eo == 'recordatorio' and f and f > hoy + dt.timedelta(days=3):
        lineas.append(f'recordatorio el {f:%d-%b} (tarea programada)')
    else:
        lineas += [f'pendiente: {x}' for x in p.get('pendientes', [])]
    estado = f"orgánico {eo}{' ' + f.strftime('%d-%b') if f else ''} · pauta {ep}"
    if lineas:
        avisos.append((p['nombre'], estado, lineas))
    else:
        al_dia.append((p['nombre'], estado))

print(f'tablero de piezas · {hoy:%d-%b-%Y} · {len(avisos)} con algo pendiente, {len(al_dia)} al día')
for n, e, ls in avisos:
    print(f'\n• {n}\n  {e}')
    for l in ls:
        print(f'  - {l}')
if todo:
    print('\nal día:')
    for n, e in al_dia:
        print(f'  · {n} ({e})')
