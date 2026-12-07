"""Deja solo los tramos elegidos de gabriel_editado.mp4 (tiempos del editado) y rehace words.json.
Uso: python3 tuto_recorte.py <carpeta> "a-b,c-d,..." """
import json, os, shutil, subprocess, sys
C = sys.argv[1]; K = [tuple(map(float, r.split('-'))) for r in sys.argv[2].split(',')]
src = f'{C}/editado_completo.mp4'
if not os.path.exists(src): shutil.copy(f'{C}/gabriel_editado.mp4', src); shutil.copy(f'{C}/words.json', f'{C}/words_completo.json')
fc = [f"[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}];[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={max(0,b-a-0.04):.3f}:d=0.04[a{i}]" for i, (a, b) in enumerate(K)]
fc.append("".join(f"[v{i}][a{i}]" for i in range(len(K))) + f"concat=n={len(K)}:v=1:a=1[v][a]")
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', src, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', f'{C}/gabriel_editado.mp4'], check=True)
W = json.load(open(f'{C}/words_completo.json')); out = []; acc = 0
for a, b in K:
    out += [{'w': x['w'], 's': round(x['s'] - a + acc, 3), 'e': round(min(x['e'], b) - a + acc, 3)} for x in W if a <= x['s'] < b - 0.05]
    acc += b - a
json.dump(out, open(f'{C}/words.json', 'w'), ensure_ascii=False)
print('ok', C, round(acc, 1), 's ·', ' '.join(x['w'] for x in out))
