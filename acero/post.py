# post.py ENTRADA SALIDA : privacidad sobre la lección final (un solo pase de lectura, una codificación).
# Ventanas del explorador/correo (OCR cada 3 s) -> desenfoque; galería de Zoom, recuadros de alumnos, mosaico -> recuadro gris.
import sys, subprocess, os, re, json, numpy as np, cv2, pytesseract
D = os.path.dirname(os.path.abspath(__file__))
FC = cv2.CascadeClassifier(os.path.join(D, 'haar_face.xml'))
KW = re.compile(r'DESCARGAS|DOWNLOADS|USUARIOS|GABO|BACKUP|CONTABILIDAD|GMAIL|HOTMAIL|OUTLOOK|[A-Za-z0-9._]@[A-Za-z]{3}|NOMBRE.?DE.?ARCHIVO|FILE.?NAME|ESTE.?EQUIPO|ACCESO.?R.PIDO', re.I)
def malo(t): return bool(re.search(r'[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,}\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,}', t)) and not re.search(r'od[ei]|DG|S\.?A|Mod', t)
def malo2(t): return len(re.sub(r'[^A-Za-záéíóúñ]', '', t)) >= 4 and not re.search(r'od[ei]|DG|S\.?A\.?S|Mod|oG', t)
def tramos(on, gap=3, pre=1.0, post=1.5):
    on = sorted(set(on))
    if not on: return []
    iv = []; s = e = on[0]
    for i in on[1:]:
        if i - e <= gap: e = i
        else: iv.append((s, e)); s = e = i
    iv.append((s, e)); return [(max(3.0, a - pre), b + post) for a, b in iv]
def en(iv): return '+'.join(f'between(t,{a},{b})' for a, b in iv)
def pares(L): return [i for i in L if any(abs(i - j) in (1, 2) for j in L)]
def main(f, o):
    p = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-i', f, '-vf', 'fps=1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    G = []; FL = []; PA = []; TI = []; GC = []; DL = {}; k = 0; FS = 1280 * 720 * 3
    while True:
        b = p.stdout.read(FS)
        if len(b) < FS: break
        a = np.frombuffer(b, np.uint8).reshape(720, 1280, 3); t = k; k += 1
        if t < 3: continue
        ai = a.astype(np.int16); mx = ai.max(2); mn = ai.min(2); nd = ((mx - mn) < 14) & (mx > 12) & (mx < 60)
        if nd[116:486, 1075:1235].mean() > 0.45: G.append(t)
        if nd[20:660, 36:1244:8].mean() > 0.6: PA.append(t)
        s = nd[::2, ::2].astype(np.uint8); s[:, :250] = 0
        n_, lab, st, _ = cv2.connectedComponentsWithStats(s, 8)
        for i in range(1, n_):
            x, y, w, h, ar = st[i]
            if 65 <= w <= 125 and 35 <= h <= 70 and ar > 0.75 * w * h and y + h < 335: FL.append((t, (x * 2 - 4, y * 2 - 4, w * 2 + 8, h * 2 + 8)))
        col = cv2.cvtColor(np.ascontiguousarray(a[0:682, 1060:1244]), cv2.COLOR_RGB2GRAY)
        fs = FC.detectMultiScale(col, 1.15, 4, minSize=(22, 22))
        if len(fs) >= 2 or any(y + h / 2 > 130 for x, y, w, h in fs): GC.append(t)
        lb = a[84:100, 1066:1242]
        if lb.std() > 18:
            g = cv2.resize(cv2.cvtColor(lb, cv2.COLOR_RGB2GRAY), None, fx=3, fy=3, interpolation=cv2.INTER_CUBIC)
            tx = pytesseract.image_to_string(g, config='--psm 7')
            if malo(tx) or malo2(tx): TI.append(t)
        if t % 3 == 0:
            g = cv2.resize(cv2.cvtColor(a[0:640], cv2.COLOR_RGB2GRAY), None, fx=2.5, fy=2.5, interpolation=cv2.INTER_CUBIC)
            d = pytesseract.image_to_data(g, config='--psm 11', output_type=pytesseract.Output.DICT)
            c = sum(1 for i, w in enumerate(d['text']) if w and KW.search(w) and float(d['conf'][i]) > 20)
            if c >= 2: DL[t] = c
    vf = []
    dl = []
    for t in sorted(DL):
        if dl and t - dl[-1][1] <= 7: dl[-1][1] = t
        else: dl.append([t, t])
    dl = [(max(3.0, x - 2.5), y + 3.5) for x, y in dl]
    g = tramos(G); pa = tramos(PA, 2); ti = tramos(pares(TI)); gc = tramos(pares(GC))
    if g: vf.append(f"drawbox=x=1060:y=96:w=184:h=584:color=0x1e1e1e:t=fill:enable='{en(g)}'")
    if gc: vf.append(f"drawbox=x=1060:y=0:w=184:h=682:color=0x1e1e1e:t=fill:enable='{en(gc)}'")
    if ti: vf.append(f"drawbox=x=1064:y=0:w=180:h=102:color=0x1e1e1e:t=fill:enable='{en(ti)}'")
    iv = []
    for t, bx in FL:
        if iv and t - iv[-1][1] <= 3 and max(abs(bx[0] - iv[-1][2][0]), abs(bx[1] - iv[-1][2][1])) <= 12: iv[-1][1] = t
        else: iv.append([t, t, bx])
    for a_, e_, bx in iv: vf.append(f"drawbox=x={bx[0]}:y={bx[1]}:w={bx[2]}:h={bx[3]}:color=0x1e1e1e:t=fill:enable='between(t,{max(3, a_ - 1)},{e_ + 1.5})'")
    if pa: vf.append(f"drawbox=x=0:y=0:w=1280:h=682:color=0x1e1e1e:t=fill:enable='{en(pa)}'")
    rep = {'dlg': dl, 'galeria': g, 'camaras': gc, 'tile': ti, 'flot': len(iv), 'pantalla': pa}
    print('POST', os.path.basename(o), json.dumps(rep), flush=True)
    if not vf and not dl:
        os.replace(f, o); return
    chain = ','.join(vf) if vf else 'null'
    fc = f"[0:v]{chain}[v0]"
    if dl:
        fc += f";[v0]split[a][b];[b]crop=1280:650:0:30,boxblur=14:2[c];[a][c]overlay=0:30:enable='{en(dl)}'[v]"
    else:
        fc += ";[v0]null[v]"
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
    vb = int(min(225, (9 * 8000 / d - 48) * 0.95))
    r = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f, '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '26', '-maxrate', f'{vb}k', '-bufsize', f'{vb * 5}k', '-r', '25', '-force_key_frames', '3', '-c:a', 'copy', '-movflags', '+faststart', o])
    if r.returncode != 0 or os.path.getsize(o) / 1e6 >= 9.5:
        print('POST_MAL', o, flush=True); os.replace(f, o)
    else:
        os.remove(f)
if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
