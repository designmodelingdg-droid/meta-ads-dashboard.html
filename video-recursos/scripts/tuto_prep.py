"""Prepara un tramo de clase (grabación de pantalla) para tutorial corto: transcribe con palabras,
quita pausas largas, acelera un poco y deja gabriel_editado.mp4 + words.json en la carpeta.
Uso: <python con faster-whisper> tuto_prep.py <tramo.mp4> <carpeta> [velocidad=1.15] [pausa_max=0.45]
"""
import json, os, subprocess, sys
from faster_whisper import WhisperModel

IN, OUT = sys.argv[1], sys.argv[2]
V = float(sys.argv[3]) if len(sys.argv) > 3 else 1.15
GAP = float(sys.argv[4]) if len(sys.argv) > 4 else 0.45
os.makedirs(OUT, exist_ok=True)
wav = f"{OUT}/a.wav"
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", IN, "-ac", "1", "-ar", "16000", wav], check=True)
m = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)
segs, info = m.transcribe(wav, language="es", word_timestamps=True, vad_filter=True,
                          initial_prompt="Revit, BIM, ChatGPT, Diroots, Dynamo, pyRevit, parámetro, plantilla, Design Modeling.")
W = [{"w": x.word.strip(), "s": x.start, "e": x.end} for s in segs for x in (s.words or []) if x.word.strip()]
# tramos a conservar: palabras agrupadas, con 0,12 s de aire
keep = []
for x in W:
    a, b = max(0, x["s"] - 0.12), x["e"] + 0.12
    if keep and a - keep[-1][1] < GAP: keep[-1][1] = max(keep[-1][1], b)
    else: keep.append([a, b])
# filtros de corte + velocidad
fc = []; n = len(keep)
for i, (a, b) in enumerate(keep):
    fc.append(f"[0:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[a{i}]")
cat = "".join(f"[v{i}][a{i}]" for i in range(n))
fc.append(f"{cat}concat=n={n}:v=1:a=1[vc][ac];[vc]setpts=PTS/{V},fps=30[v];[ac]atempo={V},loudnorm=I=-14:TP=-1.5[a]")
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", IN, "-filter_complex", ";".join(fc), "-map", "[v]", "-map", "[a]",
                "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-c:a", "aac", "-b:a", "192k", f"{OUT}/gabriel_editado.mp4"], check=True)
# tiempos nuevos de cada palabra
off = []; acc = 0.0
for a, b in keep: off.append((a, b, acc)); acc += b - a
words = []
for x in W:
    for a, b, o in off:
        if a <= x["s"] <= b:
            words.append({"w": x["w"], "s": round((x["s"] - a + o) / V, 3), "e": round((min(x["e"], b) - a + o) / V, 3)}); break
json.dump(words, open(f"{OUT}/words.json", "w"), ensure_ascii=False)
print("ok", OUT, round(acc / V, 1), "s ·", " ".join(w["w"] for w in words)[:300])
