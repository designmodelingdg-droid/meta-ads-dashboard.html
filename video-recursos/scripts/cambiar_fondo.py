"""Cambia el fondo de un video a cámara por una imagen (oficina, blueprint…), con MediaPipe ImageSegmenter.
Uso: <python con mediapipe> cambiar_fondo.py <entrada.mp4> <fondo.png> <salida.mp4> <modelo.tflite> [desenfoque=7]
La persona se recorta frame a frame (inferencia a 1/2), el borde se aprieta y suaviza para que no quede halo,
y la máscara se estabiliza con la del cuadro anterior para que no parpadee. El audio se conserva."""
import subprocess, sys, json
import cv2, numpy as np, mediapipe as mp
from mediapipe.tasks.python import vision, BaseOptions
IN, BG, OUT, MODEL = sys.argv[1:5]; BLUR = int(sys.argv[5]) if len(sys.argv) > 5 else 7
cap = cv2.VideoCapture(IN); W = int(cap.get(3)); H = int(cap.get(4)); FPS = cap.get(5)
bg = cv2.imread(BG); bh, bw = bg.shape[:2]; s = max(W / bw, H / bh)
bg = cv2.resize(bg, (int(bw * s) + 1, int(bh * s) + 1)); y0 = (bg.shape[0] - H) // 2; x0 = (bg.shape[1] - W) // 2
bg = bg[y0:y0 + H, x0:x0 + W]
if BLUR: bg = cv2.GaussianBlur(bg, (0, 0), BLUR)
bg = (bg * 0.88).astype(np.uint8)  # un poco más oscuro para que la persona resalte
seg = vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path=MODEL), running_mode=vision.RunningMode.VIDEO, output_confidence_masks=True))
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-i', IN, '-map', '0:v', '-map', '1:a?',
                       '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', OUT], stdin=subprocess.PIPE)
prev = None; i = 0
while True:
    ok, fr = cap.read()
    if not ok: break
    small = cv2.resize(fr, (W // 2, H // 2))
    img = mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(small, cv2.COLOR_BGR2RGB))
    r = seg.segment_for_video(img, int(i * 1000 / FPS)); i += 1
    m = 1.0 - r.confidence_masks[0].numpy_view()  # clase 0 = fondo
    m = cv2.resize(m, (W, H))
    m = cv2.erode((m > 0.5).astype(np.float32) * 0 + m, np.ones((3, 3), np.uint8), iterations=1)
    m = cv2.GaussianBlur(m, (0, 0), 2.2)
    m = np.clip((m - 0.35) / 0.4, 0, 1)
    if prev is not None: m = 0.6 * m + 0.4 * prev
    prev = m
    a = m[..., None]
    ff.stdin.write((fr * a + bg * (1 - a)).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait(); print('ok', OUT, i, 'cuadros')
