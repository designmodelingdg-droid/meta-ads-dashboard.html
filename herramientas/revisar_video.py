#!/usr/bin/env python3
"""Revisa un video terminado antes de publicarlo y deja hoja de contacto + portada. Uso: python3 herramientas/revisar_video.py VIDEO.mp4 [--cada 2] [--salida CARPETA]

Imprime un resumen corto (formato, duración, volumen, si sirve para reel/historia/short) y escribe en
CARPETA (por defecto <video>-revision/): hoja.jpg (un fotograma cada N s), portada.jpg (fotograma 0)
y portada-3x4.jpg (el recorte que Instagram muestra en la cuadrícula del perfil). No toca el original.
Lo que sigue siendo trabajo de Claude: MIRAR hoja.jpg (cara tapada, textos cortados) y re-transcribir la voz."""
import json, math, os, re, subprocess, sys

def sh(*a):
    return subprocess.run(a, capture_output=True, text=True)

args = sys.argv[1:]
if not args or args[0].startswith('-'):
    sys.exit(__doc__)
vid = args[0]
cada = float(args[args.index('--cada') + 1]) if '--cada' in args else 2.0
out = args[args.index('--salida') + 1] if '--salida' in args else os.path.splitext(vid)[0] + '-revision'
os.makedirs(out, exist_ok=True)

p = json.loads(sh('ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', vid).stdout)
v = next((s for s in p['streams'] if s['codec_type'] == 'video'), None)
a = next((s for s in p['streams'] if s['codec_type'] == 'audio'), None)
dur = float(p['format']['duration'])
w, h = int(v['width']), int(v['height'])
rot = int((v.get('side_data_list') or [{}])[0].get('rotation', 0) or 0)
if abs(rot) == 90: w, h = h, w
fps = eval(v['r_frame_rate']) if v else 0
mb = os.path.getsize(vid) / 1e6

avisos = []
lufs = tp = None
if a:
    r = sh('ffmpeg', '-nostdin', '-i', vid, '-map', '0:a', '-af', 'ebur128=peak=true', '-f', 'null', '-').stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); lufs = float(m[-1]) if m else None
    m = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r); tp = float(m[-1]) if m else None
    if lufs is not None and not (-17 <= lufs <= -11): avisos.append(f'volumen {lufs} LUFS fuera de -17..-11 (objetivo -14)')
    if tp is not None and tp > -0.5: avisos.append(f'pico {tp} dBFS: puede saturar')
else:
    avisos.append('SIN AUDIO')
if v.get('codec_name') not in ('h264', 'hevc'): avisos.append(f'códec {v.get("codec_name")}: mejor H.264')
if v.get('pix_fmt') not in ('yuv420p', 'yuvj420p'): avisos.append(f'pix_fmt {v.get("pix_fmt")}: usar yuv420p')
vertical = abs(w / h - 9 / 16) < 0.02
if not vertical: avisos.append(f'no es 9:16 ({w}x{h})')

# hoja de contacto, portada y recorte 3:4 del perfil
n = max(1, math.ceil(dur / cada)); cols = 6; filas = math.ceil(n / cols)
sh('ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', vid, '-vf', f'fps=1/{cada},scale=270:-2,tile={cols}x{filas}', '-frames:v', '1', '-q:v', '3', f'{out}/hoja.jpg')
sh('ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', vid, '-frames:v', '1', '-q:v', '2', f'{out}/portada.jpg')
if vertical:
    ch = int(w * 4 / 3); y = (h - ch) // 2
    sh('ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{out}/portada.jpg', '-vf', f'crop={w}:{ch}:0:{y}', f'{out}/portada-3x4.jpg')

usos = []
if vertical:
    usos.append('reel' if dur <= 90 else 'reel (más de 90 s: IG lo acepta, pero rinde peor)')
    usos.append('historia en 1 pieza' if dur <= 60 else f'historia: se parte en {math.ceil(dur/60)} pedazos')
    usos.append('short' if dur <= 180 else 'NO short (más de 3 min)')
print(f'{os.path.basename(vid)}: {w}x{h} · {fps:.0f} fps · {dur:.1f} s · {mb:.1f} MB · audio {lufs} LUFS, pico {tp} dBFS')
print('sirve para: ' + (', '.join(usos) or '—'))
print('avisos: ' + ('; '.join(avisos) if avisos else 'ninguno'))
print(f'archivos: {out}/hoja.jpg (1 cada {cada:g} s), portada.jpg' + (', portada-3x4.jpg' if vertical else ''))
