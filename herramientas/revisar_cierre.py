#!/usr/bin/env python3
"""Revisa que el CIERRE del video sea el del uso que se va a dar (orgánico o pauta). Uso: python3 herramientas/revisar_cierre.py VIDEO.mp4 --uso organico|pauta

Transcribe los últimos 15 s y deja cierre.jpg (los últimos 4 s) junto al video. Para si el cierre no
corresponde:
  orgánico → tiene que pedir comentar la palabra («comenta ...»); si manda a WhatsApp es la de pauta.
  pauta    → no puede pedir comentar (en un anuncio no lleva a comprar); debe mandar a WhatsApp o a la página.
Si el video no tiene voz (motion), el cierre está escrito en pantalla: MIRA cierre.jpg, eso no lo lee el programa.
Origen: el 16-dic-2026 se publicó en orgánico la versión de pauta del reel «¿Qué es un MCP?» (cerraba con
WhatsApp y no pedía comentar MCP)."""
import os, re, subprocess, sys

args = sys.argv[1:]
if len(args) < 3 or '--uso' not in args:
    sys.exit(__doc__)
video = args[0]
uso = args[args.index('--uso') + 1].lower().replace('á', 'a')
if uso not in ('organico', 'pauta') or not os.path.isfile(video):
    sys.exit(__doc__)

def sh(*a, **k):
    return subprocess.run(a, capture_output=True, **k)

dur = float(sh('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video, text=True).stdout.strip())
base = os.path.splitext(video)[0]
hoja = base + '-cierre.jpg'
ini = max(0, dur - 4)
sh('ffmpeg', '-v', 'error', '-y', '-ss', f'{ini:.2f}', '-i', video, '-vf',
   'fps=1,scale=270:-2,tile=4x1', '-frames:v', '1', hoja)

raw = sh('ffmpeg', '-v', 'error', '-ss', f'{max(0, dur - 15):.2f}', '-i', video, '-vn', '-ac', '1', '-ar', '16000',
         '-f', 's16le', '-').stdout
texto = ''
if raw:
    import numpy as np
    from faster_whisper import WhisperModel
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(
        a, language='es', vad_filter=True,
        initial_prompt='MCP, Revit, AutoCAD, Claude, WhatsApp, Copiloto, comenta la palabra')
    # Whisper inventa frases cuando solo hay música («Subtítulos por la comunidad de Amara.org»): se descartan.
    falsas = re.compile(r'amara|suscr[ií]bete|gracias por ver|subt[ií]tulos', re.I)
    texto = ' '.join(s.text.strip() for s in segs if s.no_speech_prob < 0.6 and not falsas.search(s.text)).strip()

t = texto.lower()
comenta = bool(re.search(r'\bcomenta\b|\bcomentar\b|deja la palabra|escribe la palabra', t))
whatsapp = bool(re.search(r'whats ?app|escr[ií]be(nos|anos)|el enlace|la p[aá]gina', t))
print(f'cierre (últimos 15 s): «{texto or "sin voz"}»')
print(f'mira también: {hoja}')

if not texto or len(texto.split()) < 4:
    print('sin voz al final: el cierre está en pantalla. MIRA la hoja antes de programar.')
    sys.exit(0)
if uso == 'organico' and not comenta:
    print('PARADO: es para orgánico y el cierre no pide comentar la palabra.'
          + (' Manda a WhatsApp: esta es la versión de PAUTA.' if whatsapp else ''))
    sys.exit(1)
if uso == 'pauta' and comenta:
    print('PARADO: es para pauta y el cierre pide comentar. En un anuncio eso no lleva a comprar: usa la versión con WhatsApp.')
    sys.exit(1)
print(f'listo: el cierre corresponde a {uso}.')
