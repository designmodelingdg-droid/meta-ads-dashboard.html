"""Carrusel / post de imagen -> video vertical 1080x1920 (TikTok y YouTube Short) con música de la casa.

Uso: python3 -I carrusel_a_video.py CONFIG.json ID VARIANTE(tt|yt) SALIDA.mp4
CONFIG: {id: {dir, medios: [01.jpg, 02.mp4…], festivo, recorte: {"02.mp4": [s_imagen, s_audio]},
         cierre_tt: {palabra, arriba, abajo} | {titulo, abajo}, cierre_yt: {titulo ("|" corta la línea), abajo, abajo_crema}}}
Regla del 1-dic-2026 (Dayana): carruseles y posts del feed también en TikTok y Shorts como video con música de la casa.
"""
import json, os, subprocess, sys, wave, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 30
REPO = '/home/user/meta-ads-dashboard.html'
PLANT = f'{REPO}/matriz-viral/entregables/plantilla-diciembre'
MUSICA = f'{REPO}/video-recursos/scripts/musica_original.py'
F_OSW = '/home/user/dg-contenido-ia/public/fonts/Oswald-700.ttf'
F_INTER = '/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
F_EMOJI = '/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf'
NAVY, COBRE, CREMA, GRIS = (10, 26, 51), (224, 122, 46), (245, 239, 230), (159, 179, 207)

cfg_all = json.load(open(sys.argv[1])); PID = sys.argv[2]; VAR = sys.argv[3]; OUT = sys.argv[4]
C = cfg_all[PID]
TMP = OUT + '.tmp'; os.makedirs(TMP, exist_ok=True)

# ---------- fondo ----------
bg = Image.open(f'{PLANT}/fondo-navy.jpg').convert('RGB')
s = max(W / bg.width, H / bg.height)
bg = bg.resize((round(bg.width * s), round(bg.height * s)), Image.LANCZOS)
bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
veil = Image.new('RGB', (W, H), NAVY)
bg = Image.blend(bg, veil, 0.35).convert('RGBA')

# ---------- tarjetas ----------
CW, CH = 980, 1225; CX0 = (W - CW) // 2; CY0 = 290; PAD = 60; GAP = 70
def sprite(img):
    img = img.convert('RGB').resize((CW, CH), Image.LANCZOS)
    m = Image.new('L', (CW, CH), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, CW - 1, CH - 1), 26, fill=255)
    sp = Image.new('RGBA', (CW + 2 * PAD, CH + 2 * PAD), (0, 0, 0, 0))
    sh = Image.new('L', sp.size, 0); ImageDraw.Draw(sh).rounded_rectangle((PAD, PAD + 18, PAD + CW, PAD + CH + 18), 26, fill=140)
    sh = sh.filter(ImageFilter.GaussianBlur(26))
    sp.putalpha(sh); sp = Image.composite(Image.new('RGBA', sp.size, (0, 0, 0, 255)), Image.new('RGBA', sp.size, (0, 0, 0, 0)), sh)
    card = img.convert('RGBA'); card.putalpha(m)
    sp.alpha_composite(card, (PAD, PAD))
    return sp

def densidad(img):
    g = img.convert('L').resize((540, 675))
    e = np.asarray(g.filter(ImageFilter.FIND_EDGES)) > 60
    return float(e.mean())

segs = []  # {'kind':'img'|'vid', ...}
for f in C['medios']:
    p = os.path.join(C['dir'], f)
    if f.endswith('.mp4'):
        dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode().strip())
        rc = C.get('recorte', {}).get(f)  # [segundos de imagen, segundos de audio]: quita el cierre propio del video
        if rc: dur = rc[1]
        segs.append({'kind': 'vid', 'path': p, 'd': dur + 0.4, 'rc': rc})
    else:
        im = Image.open(p)
        segs.append({'kind': 'img', 'sp': sprite(im), 'dens': densidad(im)})
T = 0.42  # transición
n = len(segs)
for i, sg in enumerate(segs):
    if sg['kind'] != 'img': continue
    if n == 1: sg['d'] = 5.0; continue
    x = min(1, max(0, (sg["dens"] - 0.05) / 0.06))
    d = 2.5 + 1.0 * x
    if i == 0: d = max(d, 2.8)
    if i == n - 1: d = max(d, 3.0)
    sg['d'] = round(d + T, 2)
t = 0
for sg in segs: sg['s'] = t; t += sg['d']
TC = t; CLOSE = 2.0; DUR = TC + CLOSE
NF = int(round(DUR * FPS))

# ---------- texto con emoji ----------
EMO_SET = set('📩👇🎄✨🥂👑😬🎁✅🙌👉📐🏗🏛')
def es_emoji(ch): o = ord(ch); return ch in EMO_SET or o >= 0x1F000 or 0x2600 <= o <= 0x27BF
_emof = ImageFont.truetype(F_EMOJI, 109)
def emoji_img(ch, size):
    im = Image.new('RGBA', (140, 140), (0, 0, 0, 0)); ImageDraw.Draw(im).text((0, 0), ch, font=_emof, embedded_color=True)
    bb = im.getbbox() or (0, 0, 1, 1); im = im.crop(bb)
    k = size * 0.92 / im.height; return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
def runs(txt):
    out = []; cur = '';
    for ch in txt.replace('️', ''):
        if es_emoji(ch):
            if cur: out.append(('t', cur)); cur = ''
            out.append(('e', ch))
        else: cur += ch
    if cur: out.append(('t', cur))
    return out
def line_img(txt, font, size, color):
    parts = []
    for k, v in runs(txt):
        if k == 'e': parts.append(emoji_img(v, size))
        else:
            bb = font.getbbox(v); w = font.getlength(v)
            asc, desc = font.getmetrics(); im = Image.new('RGBA', (int(w) + 4, asc + desc), (0, 0, 0, 0))
            ImageDraw.Draw(im).text((0, 0), v, font=font, fill=color); parts.append(im)
    asc, desc = font.getmetrics(); hh = asc + desc
    wt = sum(p.width for p in parts) + 8 * max(0, len(parts) - 1)
    im = Image.new('RGBA', (max(1, wt), hh), (0, 0, 0, 0)); x = 0
    for p in parts:
        y = (hh - p.height) // 2 if p.height < hh else 0
        if p.height < hh and p.height == emoji_like(p): pass
        im.alpha_composite(p, (x, max(0, y))); x += p.width + 8
    return im
def emoji_like(p): return -1
def wrap(txt, font, maxw):
    words = txt.split(); lines = []; cur = ''
    for w_ in words:
        tst = (cur + ' ' + w_).strip()
        if font.getlength(tst.replace('📩', 'MM').replace('👇', 'MM')) <= maxw or not cur: cur = tst
        else: lines.append(cur); cur = w_
    if cur: lines.append(cur)
    return lines

def overlay_cierre():
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    c = C['cierre_' + VAR]
    y = 1010
    if c.get('palabra'):
        f1 = ImageFont.truetype(F_OSW, 92); li = line_img(c.get('arriba', 'COMENTA'), f1, 92, (255, 255, 255))
        ov.alpha_composite(li, ((W - li.width) // 2, y)); y += li.height + 22
        f2 = ImageFont.truetype(F_OSW, 140); tw = f2.getlength(c['palabra']); asc, desc = f2.getmetrics()
        pw, ph = int(tw + 110), asc + desc + 24
        x0 = (W - pw) // 2; d.rounded_rectangle((x0, y, x0 + pw, y + ph), 44, fill=COBRE + (255,))
        d.text((x0 + 55, y + 6), c['palabra'], font=f2, fill=NAVY); y += ph + 36
        f3 = ImageFont.truetype(F_INTER, 50)
        for ln in wrap(c['abajo'], f3, 900):
            li = line_img(ln, f3, 50, CREMA); ov.alpha_composite(li, ((W - li.width) // 2, y)); y += li.height + 10
    else:
        f1 = ImageFont.truetype(F_OSW, 96)
        for ln in [l for part in c['titulo'].split('|') for l in wrap(part, f1, 960)]:
            li = line_img(ln, f1, 96, (255, 255, 255)); ov.alpha_composite(li, ((W - li.width) // 2, y)); y += li.height + 6
        y += 26
        f3 = ImageFont.truetype(F_INTER, 50)
        for ln in wrap(c['abajo'], f3, 900):
            li = line_img(ln, f3, 50, GRIS if not c.get('abajo_crema') else CREMA); ov.alpha_composite(li, ((W - li.width) // 2, y)); y += li.height + 10
    return ov
OV = overlay_cierre()

def pill(i):
    f = ImageFont.truetype(F_OSW, 34); txt = f'{i}/{n}'; tw = f.getlength(txt)
    im = Image.new('RGBA', (int(tw + 44), 58), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, im.width - 1, 57), 29, fill=(10, 26, 51, 170)); d.text((22, 4), txt, font=f, fill=(245, 239, 230, 230))
    return im
PILLS = [pill(i + 1) for i in range(n)]

def ease(x): x = min(1, max(0, x)); return 4 * x ** 3 if x < 0.5 else 1 - (-2 * x + 2) ** 3 / 2
def eout(x): x = min(1, max(0, x)); return 1 - (1 - x) ** 3

class Vid:
    def __init__(self, path, tv=None):
        self.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', path] + (['-t', str(tv)] if tv else []) + [ '-vf', f'fps={FPS},scale={W}:{H}', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        self.k = -1; self.last = None
    def frame(self, k):
        while self.k < k:
            b = self.p.stdout.read(W * H * 3)
            if len(b) < W * H * 3: break
            self.last = Image.frombytes('RGB', (W, H), b).convert('RGBA'); self.k += 1
        return self.last
for sg in segs:
    if sg['kind'] == 'vid': sg['v'] = Vid(sg['path'], sg['rc'][0] if sg.get('rc') else None)

def layer(sg, t_local):
    """Devuelve (imagen RGBA, es_tarjeta)"""
    if sg['kind'] == 'img': return sg['sp'], True
    k = max(0, int(t_local * FPS)); return sg['v'].frame(k), False

def place(frame, im, card, dx=0, scale=1.0, cy=None):
    if card:
        w0, h0 = im.size
        if scale != 1.0: im = im.resize((round(w0 * scale), round(h0 * scale)), Image.BILINEAR)
        ccy = (CY0 + CH / 2) if cy is None else cy
        x = round(W / 2 + dx - im.width / 2); y = round(ccy - im.height / 2)
        frame.alpha_composite(im, (x, y)) if 0 <= x and x + im.width <= W else paste_clip(frame, im, x, y)
    else:
        if scale != 1.0:
            im = im.resize((round(W * scale), round(H * scale)), Image.BILINEAR)
            m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), 22, fill=255)
            im = im.copy(); im.putalpha(m)
        ccy = H / 2 if cy is None else cy
        x = round(W / 2 + dx - im.width / 2); y = round(ccy - im.height / 2)
        paste_clip(frame, im, x, y)
def paste_clip(frame, im, x, y):
    l, t_ = max(0, x), max(0, y); r, b = min(W, x + im.width), min(H, y + im.height)
    if r <= l or b <= t_: return
    frame.alpha_composite(im.crop((l - x, t_ - y, r - x, b - y)), (l, t_))

enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', str(FPS), f'{TMP}/v.mp4'], stdin=subprocess.PIPE)
cache_key = None; cache = None
for fi in range(NF):
    t = fi / FPS
    if t < TC:
        i = max(k for k in range(n) if segs[k]['s'] <= t + 1e-9); sg = segs[i]; u = t - sg['s']
        trans = i < n - 1 and u >= sg['d'] - T
        zoom = (i == 0 and sg['kind'] == 'img')
        key = None if (trans or zoom or sg['kind'] == 'vid') else ('hold', i)
        if key is not None and key == cache_key: enc.stdin.write(cache); continue
        fr = bg.copy()
        if trans:
            p = ease((u - (sg['d'] - T)) / T); off = (CW + GAP) if sg['kind'] == 'img' and segs[i + 1]['kind'] == 'img' else W + 40
            im, cd = layer(sg, u); sc = 1.0
            if zoom: sc = 1 + 0.05 * eout((sg['d'] - T) / (sg['d'] - T))
            place(fr, im, cd, dx=-p * off, scale=sc)
            im2, cd2 = layer(segs[i + 1], 0); place(fr, im2, cd2, dx=(1 - p) * off)
            cur = i if p < 0.5 else i + 1
        else:
            im, cd = layer(sg, u); sc = 1.0
            if zoom: sc = 1 + 0.05 * eout(u / max(0.1, sg['d'] - T))
            place(fr, im, cd, scale=sc); cur = i
        if n > 1 and segs[cur]['kind'] == 'img':
            pl = PILLS[cur]; fr.alpha_composite(pl, (CX0 + CW - pl.width, CY0 - pl.height - 26))
    else:
        if cache_key == 'close_done': enc.stdin.write(cache); continue
        q = eout((t - TC) / 0.45); sg = segs[-1]
        fr = bg.copy(); im, cd = layer(sg, sg['d'])
        if cd: tgt = 0.56; cy0 = CY0 + CH / 2
        else: tgt = 0.37; cy0 = H / 2
        sc0 = 1.05 if (n == 1 and sg['kind'] == 'img') else 1.0
        place(fr, im, cd, scale=sc0 + (tgt - sc0) * q, cy=cy0 + (600 - cy0) * q)
        a = min(1, max(0, (t - TC - 0.22) / 0.35)); dy = round(30 * (1 - eout(a)))
        if a > 0:
            o = OV.copy(); al = o.getchannel('A').point(lambda v: int(v * a)); o.putalpha(al)
            fr.alpha_composite(o, (0, dy)) if dy == 0 else paste_clip(fr, o, 0, dy)
        key = 'close_done' if a >= 1 and q >= 1 else None
    b = fr.convert('RGB').tobytes(); enc.stdin.write(b)
    if t < TC and key is not None: cache_key, cache = key, b
    elif t >= TC and key == 'close_done': cache_key, cache = key, b
    else: cache_key = None
enc.stdin.close(); enc.wait()

# ---------- audio ----------
SR = 44100
subprocess.run(['python3', '-I', MUSICA, f'{DUR + 0.5:.2f}', f'{TMP}/m.wav'], check=True)
w = wave.open(f'{TMP}/m.wav'); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32768; w.close()
N = int(DUR * SR); a = a[:N] if len(a) >= N else np.vstack([a, np.zeros((N - len(a), 2))])
rng = np.random.default_rng(5)
def whoosh(at, g=0.10):
    L = int(0.45 * SR); x = rng.standard_normal(L); tt = np.arange(L) / SR
    X = np.fft.rfft(x); f = np.fft.rfftfreq(L, 1 / SR); X *= np.exp(-((np.log(f + 1) - np.log(1800)) ** 2) / 0.9); x = np.fft.irfft(X, L)
    env = np.sin(np.pi * np.clip(tt / 0.45, 0, 1)) ** 2; x = x / (np.abs(x).max() + 1e-9) * env * g
    s0 = int((at - 0.15) * SR); s0 = max(0, s0); e = min(N, s0 + L)
    a[s0:e, 0] += x[:e - s0] * 0.9; a[s0:e, 1] += x[:e - s0]
def campana(at, midi, g=0.05):
    L = int(1.6 * SR); tt = np.arange(L) / SR; f0 = 440 * 2 ** ((midi - 69) / 12)
    x = sum(np.sin(2 * np.pi * f0 * r * tt) * w_ * np.exp(-tt / dd) for r, w_, dd in ((1, 1, .6), (2.76, .45, .25), (5.4, .25, .12), (8.93, .12, .06)))
    s0 = int(at * SR); e = min(N, s0 + L)
    if s0 >= N: return
    a[s0:e, 0] += x[:e - s0] * g; a[s0:e, 1] += x[:e - s0] * g * 0.9
for i, sg in enumerate(segs[:-1]): whoosh(sg['s'] + sg['d'] - T / 2)
whoosh(TC + 0.2, 0.08)
if C.get('festivo'):
    beat = 60 / 96; mel = [76, 79, 84, 79, 81, 79, 76, 74]
    k = 0; tb = 1.2
    while tb < DUR - 1.5:
        campana(tb, mel[k % len(mel)]); k += 1; tb += beat * 2
    for j in range(16):  # cascabeles suaves
        pass
# voz de los videos
vidseg = [sg for sg in segs if sg['kind'] == 'vid']
if vidseg:
    for sg in vidseg:
        rc = sg.get('rc'); ta = (['-t', str(rc[1])] if rc else [])
        af = 'loudnorm=I=-15:TP=-1.5:LRA=11' + (f",afade=t=out:st={rc[1]-0.2}:d=0.2" if rc else '')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sg['path']] + ta + ['-vn', '-ac', '2', '-ar', str(SR), '-af', af, f'{TMP}/voz.wav'], check=True)
        w = wave.open(f'{TMP}/voz.wav'); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32768; w.close()
        s0 = int(sg['s'] * SR); e = min(N, s0 + len(v))
        # música muy baja debajo de la voz
        g = np.ones(N); r = int(0.4 * SR)
        g[s0:e] = 0.12; g[max(0, s0 - r):s0] = np.linspace(1, 0.12, s0 - max(0, s0 - r)); g[e:min(N, e + r)] = np.linspace(0.12, 1, min(N, e + r) - e)
        a *= g[:, None]; a[s0:e] += v[:e - s0]
# entrada y salida suaves
fi_ = int(0.8 * SR); fo = int(1.2 * SR)
a[:fi_] *= np.linspace(0, 1, fi_)[:, None]; a[-fo:] *= np.linspace(1, 0, fo)[:, None]
a = a / max(1e-9, np.abs(a).max()) * 0.89
w = wave.open(f'{TMP}/a.wav', 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a * 32767).astype(np.int16).tobytes()); w.close()
# loudnorm en dos pasadas a -14 LUFS
r = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{TMP}/a.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
js = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
ln = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}:measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{TMP}/v.mp4', '-i', f'{TMP}/a.wav', '-af', ln + ',aresample=44100', '-map', '0:v', '-map', '1:a',
                '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '44100', '-shortest', '-movflags', '+faststart', OUT], check=True)
print(json.dumps({'id': PID, 'var': VAR, 'dur': round(DUR, 2), 'slides': [round(sg['d'], 2) for sg in segs], 'dens': [round(sg.get('dens', 0), 3) for sg in segs]}))
