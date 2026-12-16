#!/usr/bin/env python3
"""Sube archivos al almacenamiento público de la app de contenido y da su enlace. Uso: python3 herramientas/subir_archivo.py ARCHIVO [ARCHIVO...]

Para pasarle a GoHighLevel (create-post / edit-post) un video o una imagen: pide la URL firmada a
/api/subir/firmar, sube el archivo con PUT, comprueba con HEAD que el enlace responde 200 y con el mismo
tamaño, e imprime una línea por archivo: «nombre → enlace». No envía llave: la pone el proxy del entorno.
Tipos: mp4, mov, webm, jpg, jpeg, png, webp, pdf."""
import json, os, subprocess, sys, urllib.request

U = os.environ.get('DG_CONTENIDO_URL', 'https://contenido.dgdesignmodeling.com')
T = {'.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
     '.png': 'image/png', '.webp': 'image/webp', '.pdf': 'application/pdf'}
if len(sys.argv) < 2: sys.exit(__doc__)
mal = 0
for f in sys.argv[1:]:
    ext = os.path.splitext(f)[1].lower(); typ = T.get(ext)
    if not typ or not os.path.isfile(f): print(f'NO: {f} (no existe o tipo no admitido)'); mal += 1; continue
    try:
        req = urllib.request.Request(f'{U}/api/subir/firmar', data=json.dumps({'files': [{'name': os.path.basename(f), 'type': typ}]}).encode(),
                                     headers={'Content-Type': 'application/json'}, method='POST')
        up = json.load(urllib.request.urlopen(req, timeout=60))['uploads'][0]
        r = subprocess.run(['curl', '-s', '-o', '/dev/null', '-w', '%{http_code}', '-m', '600', '-X', 'PUT', '-H', f'Content-Type: {typ}',
                            '--data-binary', f'@{f}', up['signedUrl']], capture_output=True, text=True)
        if r.stdout != '200': print(f'FALLO al subir {f}: HTTP {r.stdout}'); mal += 1; continue
        h = subprocess.run(['curl', '-sI', '-m', '60', up['publicUrl']], capture_output=True, text=True).stdout
        ok = ' 200' in h.splitlines()[0] if h else False
        size = next((l.split(':', 1)[1].strip() for l in h.splitlines() if l.lower().startswith('content-length')), '?')
        if not ok or size != str(os.path.getsize(f)): print(f'AVISO {f}: el enlace no confirma (cabecera {h.splitlines()[0] if h else "-"}, {size} bytes)'); mal += 1
        print(f'{os.path.basename(f)} → {up["publicUrl"]}')
    except Exception as e:
        print(f'ERROR {f}: {str(e)[:200]}'); mal += 1
sys.exit(1 if mal else 0)
