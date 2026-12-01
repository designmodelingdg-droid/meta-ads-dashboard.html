"""Sube videos al almacenamiento público de la app de contenido (mismo método que subir_img.py) y guarda el enlace.
Uso: PROG_DIR=<carpeta> python3 -I subir_video.py VIDEO.mp4 [...]   -> <carpeta>/video_urls.json {nombre: url pública}"""
import json,os,subprocess,urllib.request,sys
B=os.environ.get('PROG_DIR') or os.getcwd(); U='https://contenido.dgdesignmodeling.com'
out=f'{B}/video_urls.json'; urls=json.load(open(out)) if os.path.exists(out) else {}
for f in sys.argv[1:]:
    a=os.path.basename(f)
    if a in urls: continue
    try:
        req=urllib.request.Request(f'{U}/api/subir/firmar',data=json.dumps({'files':[{'name':a,'type':'video/mp4'}]}).encode(),headers={'Content-Type':'application/json'},method='POST')
        up=json.load(urllib.request.urlopen(req,timeout=60))['uploads'][0]
        r=subprocess.run(['curl','-s','-o','/dev/null','-w','%{http_code}','-m','600','-X','PUT','-H','Content-Type: video/mp4','--data-binary',f'@{f}',up['signedUrl']],capture_output=True,text=True)
        if r.stdout!='200': print('FALLO',a,r.stdout,flush=True); continue
        urls[a]=up['publicUrl']; json.dump(urls,open(out,'w'),indent=1); print('ok',a,up['publicUrl'],flush=True)
    except Exception as e: print('ERROR',a,str(e)[:300],flush=True)
