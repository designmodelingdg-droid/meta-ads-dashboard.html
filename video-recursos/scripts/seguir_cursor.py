"""«La cámara sigue el cursor»: busca dónde pasa la acción en una grabación de pantalla
(cursor, clics, ventanas que cambian) y devuelve el centro de cámara suavizado por cuadro.

Uso: python3 seguir_cursor.py <video.mp4> <salida.json> [fps_salida=30]
Salida: {"w":..,"h":..,"fps":30,"c":[[x,y,zoom],...]}  (x,y en 0..1 del cuadro original)
Método: diferencia entre cuadros a 6 fps en 320 px; centro ponderado de lo que cambió;
si casi no cambia nada, la cámara se queda quieta; zoom más alto cuando la acción es chica
(un clic) y más bajo cuando cambia media pantalla (se abre una ventana). Suavizado fuerte
para que no maree.
"""
import json, subprocess, sys
import numpy as np

IN, OUT = sys.argv[1], sys.argv[2]
FPS_OUT = int(sys.argv[3]) if len(sys.argv) > 3 else 30
W, H = 320, 180; FS = 6
info = json.loads(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", IN], capture_output=True, text=True).stdout)
vw, vh = info["streams"][0]["width"], info["streams"][0]["height"]; dur = float(info["format"]["duration"])
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", IN, "-vf", f"fps={FS},scale={W}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
ys, xs = np.mgrid[0:H, 0:W]
pts = []; cx, cy, z = 0.5, 0.5, 1.6
for i in range(len(fr)):
    if i == 0: pts.append((cx, cy, z)); continue
    d = np.abs(fr[i] - fr[i - 1]); m = d > 18
    m[:8, :] = False; m[-12:, :] = False  # barra de título y barra de tareas
    n = m.sum()
    if n > 25:
        tx, ty = (xs[m].mean() / W, ys[m].mean() / H)
        area = n / (W * H)
        tz = 2.1 if area < 0.01 else 1.8 if area < 0.05 else 1.4 if area < 0.2 else 1.15
        cx, cy, z = tx, ty, tz
    pts.append((cx, cy, z))
p = np.array(pts)
# suavizado: media móvil de 1,5 s y luego EMA
k = int(FS * 1.5) | 1
pad = np.pad(p, ((k // 2, k // 2), (0, 0)), mode="edge")
sm = np.stack([np.convolve(pad[:, j], np.ones(k) / k, mode="valid") for j in range(3)], 1)
out = []; a = 0.18; cur = sm[0].copy()
for t in np.arange(0, dur, 1 / FPS_OUT):
    tgt = sm[min(len(sm) - 1, int(t * FS))]
    cur = cur + (tgt - cur) * a
    out.append([round(float(cur[0]), 4), round(float(cur[1]), 4), round(float(cur[2]), 3)])
json.dump({"w": vw, "h": vh, "fps": FPS_OUT, "c": out}, open(OUT, "w"))
print("ok", OUT, len(out), "cuadros", f"{vw}x{vh}")
