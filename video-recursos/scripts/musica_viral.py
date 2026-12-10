"""Música original estilo «future bounce» (sin copyright), pensada para reels cortos.

Más pegadiza que musica_energica.py: melodía principal tarareable con timbre de «voz cortada»,
bajo que rebota en contratiempo, subida con redoble y silencio antes del drop.
Un compás dura 1,75 s (137,14 BPM), así que cada 2 compases (3,5 s) cae un cambio de lámina.

Uso: python3 musica_viral.py <compases_intro> <compases_cuerpo> <cola_s> <out.wav>
Ej.: python3 musica_viral.py 2 8 0.5 musica.wav   → 18 s, drop en 3,5 s
"""
import sys, wave
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100
IB, BARS, COLA, OUT = int(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
BAR = 1.75
BEAT = BAR / 4
S16 = BEAT / 4
INTRO = IB * BAR
DUR = INTRO + BARS * BAR + COLA
L = int((DUR + 0.6) * SR)
rng = np.random.default_rng(7)
mix = np.zeros((L, 2))
duck = np.ones(L)


def t(sec): return np.arange(max(1, int(sec * SR))) / SR
def hz(m): return 440 * 2 ** ((m - 69) / 12)


def filt(x, fc, kind="low", order=2):
    if kind == "band":
        b, a = butter(order, [fc[0] / (SR / 2), fc[1] / (SR / 2)], "band")
    else:
        b, a = butter(order, min(fc, SR / 2 - 100) / (SR / 2), kind)
    return lfilter(b, a, x)


def add(x, at, gain=1.0, pan=0.0, ducked=True):
    s = int(at * SR)
    if s >= L or s < 0: return
    e = min(L, s + len(x)); x = x[:e - s] * gain
    if ducked: x = x * duck[s:e]
    mix[s:e, 0] += x * (1 - pan) ** 0.5
    mix[s:e, 1] += x * (1 + pan) ** 0.5


def saw(f, tt, det=0.0, ph0=None):
    ph = (f * (1 + det) * tt + (rng.random() if ph0 is None else ph0)) % 1
    return 2 * ph - 1


# ---------- percusión ----------
def kick():
    tt = t(0.4); f = 48 + 140 * np.exp(-tt / 0.03)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.2)
    x[:150] += rng.standard_normal(150) * np.linspace(0.5, 0, 150)
    return np.tanh(x * 2.2)


def clap():
    tt = t(0.3); n = rng.standard_normal(len(tt))
    env = np.exp(-tt / 0.08)
    for d in (0.0, 0.009, 0.019):
        s = int(d * SR); env[s:s + 90] += 0.9
    x = filt(n, (900, 6000), "band") * env
    snare = np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / 0.05) * 0.5
    x = x / np.max(np.abs(x)) + snare
    return x / np.max(np.abs(x))


def hat(dec=0.02):
    tt = t(dec * 6); x = filt(rng.standard_normal(len(tt)), 7000, "high") * np.exp(-tt / dec)
    return x / np.max(np.abs(x))


def snap():
    tt = t(0.12); x = filt(rng.standard_normal(len(tt)), (1800, 5000), "band") * np.exp(-tt / 0.025)
    return x / np.max(np.abs(x))


# ---------- instrumentos ----------
def lead(m, sec, bright=1.0):
    """Supersaw con formantes: suena a «voz cortada» y se pega al oído."""
    tt = t(sec + 0.08)
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.5 * tt) * np.minimum(1, tt / 0.15)
    f = hz(m) * vib
    x = sum(saw(f, tt, d) for d in (-0.011, -0.005, 0, 0.005, 0.011)) / 5
    x += np.sign(np.sin(2 * np.pi * f * 2 * tt)) * 0.12
    voz = filt(x, (650, 1100), "band") * 1.6 + filt(x, (1900, 2700), "band") * 1.0
    x = filt(x, 3500 + 2500 * bright) * 0.55 + voz * 0.6
    env = np.minimum(1, tt / 0.006) * (0.55 + 0.45 * np.exp(-tt / 0.07))
    env *= np.clip((sec + 0.06 - tt) / 0.06, 0, 1)
    return x * env


def bounce_bass(m, sec):
    """Bajo con caída de tono al inicio (el «boing» del future bounce)."""
    tt = t(sec)
    f = hz(m) * (1 + 0.9 * np.exp(-tt / 0.018))
    ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) * 0.9 + (2 * (ph % 1) - 1) * 0.35
    x = filt(x, 900)
    env = np.minimum(1, tt / 0.003) * np.exp(-tt / 0.16) * np.clip((sec - tt) / 0.02, 0, 1)
    return np.tanh(x * 2.0) * env


def sub(m, sec):
    tt = t(sec)
    return np.sin(2 * np.pi * hz(m) * tt) * np.minimum(1, tt / 0.01) * np.clip((sec - tt) / 0.03, 0, 1)


def chord_stab(ms, sec, fc=2600):
    tt = t(sec)
    x = sum(saw(hz(m), tt, d) for m in ms for d in (-0.008, 0, 0.008)) / (3 * len(ms))
    x = filt(x, fc)
    return x * np.minimum(1, tt / 0.004) * np.exp(-tt / 0.12)


def pad(ms, sec, fc=1500):
    tt = t(sec)
    x = sum(saw(hz(m), tt, d) for m in ms for d in (-0.012, -0.004, 0.004, 0.012)) / (4 * len(ms))
    x = filt(x, fc)
    return x * np.minimum(1, tt / 0.15) * np.clip((sec - tt) / 0.2, 0, 1)


# ---------- armonía y gancho (Fa menor: Fm – Db – Ab – Eb) ----------
PROG = [(41, [65, 68, 72]), (37, [65, 68, 73]), (44, [63, 68, 72]), (39, [63, 67, 70])]
# gancho de 1 compás en semicorcheas: (paso, nota, duración en semicorcheas)
HOOK = {
    0: [(0, 72, 2), (3, 72, 1), (4, 75, 2), (6, 77, 2), (10, 75, 1), (11, 72, 2), (14, 70, 2)],
    1: [(0, 72, 2), (3, 72, 1), (4, 75, 2), (6, 77, 2), (10, 80, 2), (12, 77, 2), (14, 75, 2)],
    2: [(0, 75, 2), (3, 75, 1), (4, 72, 2), (6, 75, 2), (10, 77, 1), (11, 75, 2), (14, 72, 2)],
    3: [(0, 70, 2), (3, 70, 1), (4, 72, 2), (6, 75, 3), (10, 74, 2), (12, 70, 4)],
}

K, C, HH, SN = kick(), clap(), hat(), snap()

# ---------- intro: pad filtrado que se abre, gancho insinuado, redoble ----------
for b in range(IB):
    root, ch = PROG[b % 4]
    bs = b * BAR
    add(pad(ch, BAR, 500 + 900 * (b + 1) / IB), bs, 0.35, ducked=False)
    for st, m, d in HOOK[b % 4]:
        add(filt(lead(m, d * S16 * 0.9), 1200 + 1400 * b), bs + st * S16, 0.18, 0.15, ducked=False)
    for k in range(4):
        add(SN, bs + k * BEAT + BEAT / 2, 0.12, -0.2, ducked=False)
# redoble que acelera en el último compás de la intro
rb = (IB - 1) * BAR
for i in range(16):
    step = S16 if i < 8 else S16 / 2
    pos = rb + (i * S16 if i < 8 else 8 * S16 + (i - 8) * S16 / 2)
    add(C, pos, 0.06 + 0.015 * i, 0.0, ducked=False)
for i in range(8):
    add(C, rb + 12 * S16 + i * S16 / 2, 0.22, 0.0, ducked=False)
tt = t(INTRO)
riser = filt(rng.standard_normal(len(tt)), 2500, "high") * (tt / INTRO) ** 3 * 0.12
add(riser, 0, 1.0, ducked=False)
# hueco antes del drop (1/8 de compás en silencio)
gap = int((INTRO - BEAT / 2) * SR), int(INTRO * SR)
mix[gap[0]:gap[1]] *= np.linspace(1, 0, gap[1] - gap[0])[:, None] ** 3

# ---------- cuerpo ----------
for b in range(BARS):
    root, ch = PROG[b % 4]
    bs = INTRO + b * BAR
    alto = b >= BARS // 2           # segunda mitad: gancho una octava arriba + coro
    for k in range(4):
        at = bs + k * BEAT
        s = int(at * SR); e = min(L, s + int(0.2 * SR))
        duck[s:e] = np.minimum(duck[s:e], 0.25 + 0.75 * np.linspace(0, 1, e - s) ** 0.5)
    for k in range(4):
        at = bs + k * BEAT
        add(K, at, 1.0, ducked=False)
        if k in (1, 3): add(C, at, 0.5, 0.05, ducked=False)
        for h in range(4):
            add(HH, at + h * S16, 0.10 if h % 2 else 0.05, -0.35, ducked=False)
        add(bounce_bass(root + 12, BEAT / 2 * 0.85), at + BEAT / 2, 0.55)
        add(sub(root, BEAT * 0.9), at, 0.35)
    # acordes cortados en el contratiempo (aire «house»)
    for st in (2, 6, 10, 13):
        add(chord_stab(ch, S16 * 1.6), bs + st * S16, 0.16, 0.3 if st % 4 else -0.3)
    for st, m, d in HOOK[b % 4]:
        mm = m + (12 if alto else 0)
        add(lead(mm, d * S16 * 0.92, 1.0 if alto else 0.6), bs + st * S16, 0.30, -0.1)
        if alto:
            add(lead(m, d * S16 * 0.92, 0.4), bs + st * S16, 0.16, 0.25)
    if alto: add(pad(ch, BAR, 2400), bs, 0.12)
    if b == BARS // 2 - 1:       # pequeño redoble antes de la subida de octava
        for i in range(4): add(C, bs + 12 * S16 + i * S16, 0.18 + 0.05 * i, ducked=False)

# ---------- cola ----------
ce = INTRO + BARS * BAR
add(K, ce, 1.0, ducked=False)
add(C, ce, 0.4, ducked=False)
add(pad([65, 68, 72, 77], COLA + 0.5, 1800), ce, 0.35, ducked=False)
add(sub(41, min(COLA + 0.3, 0.8)), ce, 0.4, ducked=False)
add(lead(77, 0.4, 1.0), ce, 0.25, ducked=False)

fin = int(DUR * SR); fo = int(min(0.5, COLA) * SR)
mix[fin - fo:fin] *= np.linspace(1, 0, fo)[:, None]
mix = mix[:fin]
mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.8) * 0.9
w = wave.open(OUT, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
print("ok", round(DUR, 2), "s · drop en", round(INTRO, 2), "s")
