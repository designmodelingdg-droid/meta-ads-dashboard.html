"""priv.py VIDEO : detecta galería de Zoom (pantalla oscura sin interfaz arriba), caras en la franja derecha
y contenido en el margen derecho cuando ese margen suele estar negro. Difumina esos tramos (pantalla
completa o franja derecha de 260 px), re-codifica en el sitio bajo 9,5 MB con keyframe en 3,0 s.
Imprime PRIV <archivo> {json} o LIMPIO <archivo>. No toca los primeros 3 s (portada)."""
import sys,json,subprocess,os,cv2,numpy as np
f=sys.argv[1]; dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
W,H=640,360
haar=cv2.CascadeClassifier(os.path.join(os.path.dirname(os.path.abspath(__file__)),'haar_face.xml'))
G,F,MB,MC=[],[],[],[]
pr=subprocess.Popen(['ffmpeg','-v','error','-ss','4','-i',f,'-vf',f'fps=1,scale={W}:{H},format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
t=4.0
while True:
    buf=pr.stdout.read(W*H)
    if len(buf)<W*H: break
    g=np.frombuffer(buf,np.uint8).reshape(H,W); h,w=H,W
    dark=(g<40).mean(); top=cv2.Canny(g[:int(h*.1)],80,160).mean()/255
    if dark>0.6 and top<0.04: G.append(t)
    if len(haar.detectMultiScale(g[:,w-130:],1.1,5,minSize=(20,20)))>0: F.append(t)
    m=g[:,int(w*.875):]; MB.append(m.mean()<12 and (m>40).mean()<0.01); MC.append((t,(m>40).mean()>0.02))
    t+=1.0
pr.wait()
margen=0
if MB and sum(MB)/len(MB)>=0.8:
    for tt,c in MC:
        if c and tt not in G: F.append(tt); margen+=1
def tramos(ts):
    ts=sorted(set(ts)); out=[]
    for x in ts:
        a,b=max(3.0,x-1),x+1.5
        if out and a<=out[-1][1]: out[-1][1]=max(out[-1][1],b)
        else: out.append([a,b])
    return [[round(a,1),round(min(b,dur),1)] for a,b in out]
gt,ft=tramos(G),tramos(F)
if not gt and not ft:
    try: print('LIMPIO',f,flush=True)
    except BrokenPipeError: pass
    sys.exit()
if os.environ.get('DETECTAR'):
    print('PRIV',f,json.dumps({'galeria':gt,'franja':ft,'margen':margen}),flush=True); sys.exit()
en=lambda T:'+'.join(f'between(t,{a},{b})' for a,b in T)
parts=[]; cur='0:v'
if gt: parts.append(f"[{cur}]split=2[a1][a2];[a2]boxblur=40:4[ab];[a1][ab]overlay=enable='{en(gt)}'[g1]"); cur='g1'
if ft: parts.append(f"[{cur}]split=2[c1][c2];[c2]crop=260:ih:iw-260:0,boxblur=30:3[cr];[c1][cr]overlay=x=W-260:y=0:enable='{en(ft)}'[g2]"); cur='g2'
vb=int((9.2e6*8/dur-56e3)/1000)
tmp=f+'.tmp.mp4'
r=subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-filter_complex',';'.join(parts),'-map',f'[{cur}]','-map','0:a?',
 '-c:v','libx264','-preset','veryfast','-b:v',f'{vb}k','-maxrate',f'{int(vb*1.3)}k','-bufsize',f'{vb*2}k','-pix_fmt','yuv420p',
 '-force_key_frames','0,3','-c:a','copy','-movflags','+faststart',tmp])
if r.returncode==0 and os.path.getsize(tmp)<9.5e6: os.replace(tmp,f)
else:
    print('ERROR priv',f,flush=True); sys.exit(1)
try: print('PRIV',f,json.dumps({'galeria':gt,'franja':ft,'margen':margen}),flush=True)
except BrokenPipeError: pass
