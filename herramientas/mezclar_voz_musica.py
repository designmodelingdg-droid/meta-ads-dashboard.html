#!/usr/bin/env python3
"""Pone (o cambia) la música de fondo bajo la voz y comprueba que no la tape. Uso: python3 herramientas/mezclar_voz_musica.py VIDEO.mp4 VOZ.wav MUSICA.wav SALIDA.mp4 [--vol 0.10]

VIDEO aporta la imagen; VOZ es la voz limpia (sin música); MUSICA la pista de fondo. Recorta la música a
la duración del video, le pone fundido de entrada y salida, mezcla y deja el total cerca de -14 LUFS.
Antes de mezclar mide la voz y la música ya bajada: si la música queda a menos de 15 dB de la voz, se para
y no escribe nada (es lo que pasó con el reel del MCP el 16-dic-2026, música a 0.3). Nunca sobrescribe.
Regla de la casa: volumen de música entre 0.08 y 0.13."""
import math, os, re, subprocess, sys

def sh(*a):
    return subprocess.run(a, capture_output=True, text=True)

def lufs(path, filtro=''):
    r = sh('ffmpeg', '-nostdin', '-i', path, '-map', '0:a', '-af', (filtro + ',' if filtro else '') + 'ebur128', '-f', 'null', '-').stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)
    return float(m[-1]) if m else None

a = [x for x in sys.argv[1:]]
vol = 0.10
if '--vol' in a:
    i = a.index('--vol'); vol = float(a[i + 1]); del a[i:i + 2]
if len(a) != 4: sys.exit(__doc__)
video, voz, musica, salida = a
if os.path.exists(salida): sys.exit(f'ya existe {salida}: elige otro nombre (no se sobrescribe)')
if not 0.05 <= vol <= 0.15: print(f'AVISO: vol {vol} fuera de la regla (0.08–0.13)')

dur = float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video).stdout)
lv = lufs(voz); lm = lufs(musica, f'atrim=0:{dur},volume={vol}')
dif = lv - lm if lv is not None and lm is not None else None
print(f'voz {lv} LUFS · música bajada {lm} LUFS · diferencia {dif:.1f} dB' if dif is not None else 'no se pudo medir')
if dif is None or dif < 15:
    sys.exit('PARADO: la música tapa la voz (diferencia < 15 dB). Baja --vol.')

fo = max(0, dur - 0.8)
f = (f'[2:a]atrim=0:{dur},asetpts=N/SR/TB,volume={vol},afade=t=in:st=0:d=0.33,afade=t=out:st={fo}:d=0.8[m];'
     f'[1:a]aresample=48000[v];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5[a]')
r = sh('ffmpeg', '-nostdin', '-v', 'error', '-i', video, '-i', voz, '-i', musica, '-filter_complex', f,
       '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
       '-t', f'{dur}', '-movflags', '+faststart', salida)
if r.returncode: sys.exit(r.stderr[-800:])
print(f'listo: {salida} · {dur:.1f} s · total {lufs(salida)} LUFS (objetivo -14)')
