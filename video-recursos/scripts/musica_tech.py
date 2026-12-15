"""Música original estilo «tech house / synthwave» (sin copyright), para demos de software y pautas.

Distinta de musica_energica.py y musica_viral.py: 122 BPM, Re menor (Dm–Bb–F–C), arpegio de
pluck en semicorcheas, bajo con bombeo (sidechain), pad cálido, bombo a negras, clap en 2 y 4,
hats en contratiempo. Entra filtrada 2 compases y abre el filtro. Termina con un golpe y cola.

Uso: python3 musica_tech.py <duración_s> <salida.wav>
"""
import sys, wave
import numpy as np
from scipy.signal import butter, lfilter

SR = 44100
DUR, OUT = float(sys.argv[1]), sys.argv[2]
BPM = 122
BEAT = 60 / BPM
BAR = 4 * BEAT
S16 = BEAT / 4
N = int((DUR + 0.8) * SR)
rng = np.random.default_rng(11)
L = np.zeros(N); R = np.zeros(N)
side = np.ones(N)


def hz(m):
    return 440 * 2 ** ((m - 69) / 12)


def put(buf, x, t, g=1.0):
    i = int(t * SR)
    if i >= N:
        return
    x = x[: N - i]
    buf[i:i + len(x)] += x * g


def env(n, a=0.005, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)


def saw(f, n, det=0.0):
    t = np.arange(n) / SR
    return 2 * ((t * f * (1 + det)) % 1) - 1


def lp(x, fc):
    b, a = butter(2, min(fc, SR / 2 - 100) / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, fc):
    b, a = butter(2, fc / (SR / 2), "high")
    return lfilter(b, a, x)


# acordes (MIDI) Dm – Bb – F – C
CH = [[62, 65, 69], [58, 62, 65], [65, 69, 72], [60, 64, 67]]
ROOT = [38, 34, 41, 36]
nbars = int(np.ceil(DUR / BAR))
INTRO = 2  # compases filtrados
fin = DUR - 1.2  # golpe final

# ── batería ──
kn = int(0.35 * SR); tk = np.arange(kn) / SR
kick = np.sin(2 * np.pi * (48 + 110 * np.exp(-tk * 30)) * tk) * np.exp(-tk * 9)
cn = int(0.25 * SR)
clap = hp(rng.standard_normal(cn), 900) * env(cn, 0.002, 0.06)
hn = int(0.12 * SR)
hat = hp(rng.standard_normal(hn), 7000) * env(hn, 0.001, 0.03)
ohat = hp(rng.standard_normal(int(0.3 * SR)), 6000) * env(int(0.3 * SR), 0.001, 0.09)

for b in range(nbars):
    t0 = b * BAR
    if t0 >= fin:
        break
    full = b >= INTRO
    for q in range(4):
        tq = t0 + q * BEAT
        if tq >= fin:
            break
        if full or q % 2 == 0:
            put(L, kick, tq, 0.9); put(R, kick, tq, 0.9)
            i = int(tq * SR); n = int(0.22 * SR)
            side[i:i + n] = np.minimum(side[i:i + n], 0.35 + 0.65 * np.linspace(0, 1, len(side[i:i + n])) ** 0.6)
        if full and q in (1, 3):
            put(L, clap, tq, 0.35); put(R, clap, tq + 0.004, 0.35)
        if full:
            put(L, ohat, tq + BEAT / 2, 0.10); put(R, ohat, tq + BEAT / 2, 0.13)
        for s in range(4):
            if full or s == 2:
                g = 0.07 if s % 2 else 0.04
                put(L if s % 2 else R, hat, tq + s * S16, g)

# ── bajo, pad y arpegio por compás ──
for b in range(nbars):
    t0 = b * BAR
    if t0 >= fin:
        break
    c = b % 4
    full = b >= INTRO
    cut = 900 if not full else 3800
    # bajo: corcheas en contratiempo con la fundamental
    for e in range(8):
        n = int(BEAT / 2 * SR * 0.9)
        f = hz(ROOT[c] + (12 if e in (3, 7) else 0))
        x = lp(saw(f, n) + 0.5 * np.sin(2 * np.pi * f / 2 * np.arange(n) / SR), 600) * env(n, 0.004, 0.18)
        if full:
            put(L, x, t0 + e * BEAT / 2, 0.20); put(R, x, t0 + e * BEAT / 2, 0.20)
    # pad
    n = int(BAR * SR)
    pad = sum(saw(hz(m), n, 0.003) + saw(hz(m), n, -0.004) for m in CH[c])
    pad = lp(pad, 1400 if full else 700) * np.minimum(1, np.arange(n) / (0.15 * SR)) * np.minimum(1, (n - np.arange(n)) / (0.1 * SR))
    put(L, pad, t0, 0.035); put(R, pad, t0, 0.04)
    # arpegio en semicorcheas: notas del acorde + octava
    notas = CH[c] + [CH[c][0] + 12]
    patron = [0, 1, 2, 3, 2, 1, 0, 2, 3, 1, 2, 0, 3, 2, 1, 2]
    for s in range(16):
        ts = t0 + s * S16
        if ts >= fin:
            break
        n = int(S16 * SR * 1.6)
        m = notas[patron[s]] + 12
        x = lp(saw(hz(m), n) + 0.6 * saw(hz(m), n, 0.006), cut) * env(n, 0.002, 0.07)
        put(L, x, ts, 0.10 if s % 2 else 0.12); put(R, x, ts + 0.012, 0.11)

# ── subida (ruido) antes de abrir el filtro y golpe final ──
rn = int(BAR * SR)
riser = hp(rng.standard_normal(rn), 2500) * np.linspace(0, 1, rn) ** 2
put(L, riser, (INTRO - 1) * BAR, 0.10); put(R, riser, (INTRO - 1) * BAR, 0.10)
put(L, kick, fin, 1.0); put(R, kick, fin, 1.0)
cn2 = int(1.2 * SR)
crash = hp(rng.standard_normal(cn2), 4000) * env(cn2, 0.001, 0.5)
put(L, crash, fin, 0.15); put(R, crash, fin + 0.01, 0.15)
n = int(1.2 * SR)
last = sum(saw(hz(m), n, 0.003) for m in CH[0]) + saw(hz(ROOT[0]), n)
put(L, lp(last, 1800) * env(n, 0.003, 0.45), fin, 0.06); put(R, lp(last, 1800) * env(n, 0.003, 0.45), fin, 0.06)

# ── mezcla: bombeo, fade, normalizar ──
L[: len(side)] *= np.where(np.arange(N) / SR < fin, side, 1)
R[: len(side)] *= np.where(np.arange(N) / SR < fin, side, 1)
n = int(DUR * SR)
out = np.stack([L[:n], R[:n]], 1)
fo = int(0.4 * SR)
out[-fo:] *= np.linspace(1, 0, fo)[:, None]
out /= np.max(np.abs(out)) + 1e-9
out = np.tanh(out * 1.3) / np.tanh(1.3) * 0.9
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print(OUT, round(DUR, 2), "s")
