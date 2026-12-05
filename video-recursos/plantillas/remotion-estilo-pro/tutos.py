"""Arma src/tutos.ts desde un JSON {id: {carpeta, hook, tag, fin, keys, fix}}; copia el video editado a public/tuto/
y calcula la cámara con seguir_cursor.py. Uso: python3 scripts/tutos.py <meta_tutos.json>"""
import json, os, shutil, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SC = '/home/user/meta-ads-dashboard.html/video-recursos/scripts/seguir_cursor.py'
M = json.load(open(sys.argv[1])); os.makedirs(f'{R}/public/tuto', exist_ok=True); out = {}
for k, m in M.items():
    c = m['carpeta']; v = f'{c}/gabriel_editado.mp4'
    if not os.path.exists(v): print('falta', k); continue
    shutil.copy(v, f'{R}/public/tuto/{k}.mp4')
    cam = f'{c}/cam.json'
    if not os.path.exists(cam) or os.path.getmtime(cam) < os.path.getmtime(v): subprocess.run(['python3', SC, v, cam], check=True)
    ws = json.load(open(f'{c}/words.json')); fix = m.get('fix', {})
    words = []
    for x in ws:
        w = x['w'].strip(); b = w.rstrip('.,;:?!'); t = w[len(b):]
        if b in fix: w = fix[b] + t
        if w: words.append({'w': w, 's': round(x['s'], 3), 'e': round(x['e'], 3)})
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v], capture_output=True, text=True).stdout)
    out[k] = {'src': f'{k}.mp4', 'dur': round(dur, 2), 'cam': json.load(open(cam)), 'words': words, 'hook': m['hook'], 'tag': m['tag'], 'fin': m['fin'], 'keys': m.get('keys', '\\d')}
    print('ok', k, round(dur, 1))
open(f'{R}/src/tutos.ts', 'w').write("// Generado por scripts/tutos.py — no editar a mano\nexport type TutoData = { src: string; dur: number; cam: { w: number; h: number; fps: number; c: number[][] }; words: { w: string; s: number; e: number }[]; hook: string[]; tag: string; fin: [string, string]; keys?: string };\nexport const TUTOS: Record<string, TutoData> = " + json.dumps(out, ensure_ascii=False) + ";\n")
