"""Música navideña original (sin copyright), generada por código: campanitas (celesta), cascabeles,
bajo suave y pad cálido en Do mayor, 112 BPM. Va de fondo bajita (volume≈0.12) debajo de la voz.
Uso: python3 musica_navidad.py <duración_s> <salida.wav>
"""
import sys, wave
import numpy as np

SR = 44100
DUR, OUT = float(sys.argv[1]), sys.argv[2]
BPM = 112; BEAT = 60 / BPM
N = int((DUR + 1) * SR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(25)

def note(f):
    return 440.0 * 2 ** ((f - 69) / 12)

def add(buf, start, sig):
    i = int(start * SR)
    if i >= N: return
    j = min(N, i + len(sig)); buf[i:j] += sig[: j - i]

def celesta(m, dur=1.2, amp=0.22):
    t = np.arange(int(dur * SR)) / SR; f = note(m)
    s = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 4.2 * f * t)) * np.exp(-t * 3.2)
    return amp * s * np.minimum(1, t * 400)

def bass(m, dur, amp=0.18):
    t = np.arange(int(dur * SR)) / SR; f = note(m)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    env = np.minimum(1, t * 60) * np.exp(-t * 1.6)
    return amp * s * env

def pad(ms, dur, amp=0.05):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * note(m) * t) + 0.3 * np.sin(2 * np.pi * note(m) * 1.003 * t) for m in ms)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.4)
    return amp * s * env

def bells(dur=0.12, amp=0.06):
    n = int(dur * SR); t = np.arange(n) / SR
    s = rng.standard_normal(n)
    s = np.diff(np.concatenate([[0], s]))  # brillo (agudos)
    return amp * s * np.exp(-t * 38)

# I – vi – IV – V en Do mayor (C, Am, F, G), un compás (4 tiempos) por acorde
CH = [(60, [60, 64, 67]), (57, [57, 60, 64]), (53, [53, 57, 60]), (55, [55, 59, 62])]
MEL = [[76, 79, 84, 79], [76, 72, 76, 81], [77, 81, 84, 81], [79, 74, 79, 83]]  # arpegio de campanitas
bar = 4 * BEAT; t0 = 0.0; k = 0
while t0 < DUR:
    root, tri = CH[k % 4]
    add(L, t0, pad(tri, bar)); add(R, t0, pad(tri, bar))
    add(L, t0, bass(root - 24, BEAT * 1.8)); add(R, t0, bass(root - 24, BEAT * 1.8))
    add(L, t0 + 2 * BEAT, bass(root - 17, BEAT * 1.8)); add(R, t0 + 2 * BEAT, bass(root - 17, BEAT * 1.8))
    for i, m in enumerate(MEL[k % 4]):
        c = celesta(m); add(L, t0 + i * BEAT, c * 0.9); add(R, t0 + i * BEAT + 0.012, c)
        if k % 2: add(L, t0 + i * BEAT + BEAT / 2, celesta(m + 12, 0.6, 0.08)); add(R, t0 + i * BEAT + BEAT / 2, celesta(m + 12, 0.6, 0.1))
    for e in range(8):  # cascabeles en corcheas, acento en 2 y 4
        a = 0.08 if e % 4 == 2 else 0.045
        b = bells(amp=a); add(L, t0 + e * BEAT / 2, b); add(R, t0 + e * BEAT / 2 + 0.006, b)
    t0 += bar; k += 1

mix = np.stack([L, R], 1)[: int(DUR * SR)]
fade = int(1.0 * SR); mix[:fade] *= np.linspace(0, 1, fade)[:, None]; mix[-fade:] *= np.linspace(1, 0, fade)[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.8
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print("ok", OUT, round(DUR, 1), "s")
