"""Sube videos de pauta a la app de contenido y los deja como borradores para programar.

Uso: python3 -I scripts/programador/subir_video.py LISTA.json [--previa]

LISTA.json es una lista de videos:
  [{"archivo": "/ruta/video.mp4", "titulo": "Acero · versión A", "caption": "texto del post",
    "fecha": "2026-12-10T15:00:00-05:00", "redes": ["instagram", "facebook"]}]
- archivo: MP4, MOV o WEBM local (máx. 500 MB).
- fecha: con hora y zona (hora de Ecuador = -05:00). Una fecha ya pasada no se programa.
- redes: instagram, facebook, tiktok, youtube, linkedin, threads (por defecto instagram + facebook).

Qué hace: sube cada video al almacenamiento de la app (URL firmada) e importa la pieza como reel
en BORRADOR. Nada se publica solo: la pieza queda en la app para aprobarla y ahí se programa.
--previa: revisa la lista y muestra lo que haría, sin subir ni importar nada.
Guarda el avance en videos_subidos.json (junto a LISTA.json): si se corta, al repetirlo no sube dos veces.
No envía encabezado Authorization: la llave la pone el proxy del entorno."""
import datetime, hashlib, json, os, re, subprocess, sys, urllib.request

U = 'https://contenido.dgdesignmodeling.com'
TIPOS = {'.mp4': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm'}
REDES = {'instagram', 'facebook', 'tiktok', 'youtube', 'linkedin', 'threads'}
MAX_BYTES = 500 * 1024 * 1024


def llamar(ruta, datos, t=290):
    req = urllib.request.Request(U + ruta, data=json.dumps(datos).encode(),
                                 headers={'Content-Type': 'application/json'}, method='POST')
    return json.load(urllib.request.urlopen(req, timeout=t))


def revisar(v, i):
    """Devuelve (video normalizado, lista de problemas)."""
    probs = []
    if not isinstance(v, dict):
        return None, [f'#{i}: no es un objeto']
    archivo = str(v.get('archivo') or '')
    ext = os.path.splitext(archivo)[1].lower()
    if not os.path.isfile(archivo):
        probs.append(f'#{i}: no existe el archivo {archivo!r}')
    elif os.path.getsize(archivo) > MAX_BYTES:
        probs.append(f'#{i}: {archivo} pesa más de 500 MB')
    if ext not in TIPOS:
        probs.append(f'#{i}: formato {ext or "sin extensión"} no admitido (mp4, mov, webm)')
    titulo = str(v.get('titulo') or '').strip()
    if not titulo:
        probs.append(f'#{i}: falta el título')
    try:
        fecha = datetime.datetime.fromisoformat(str(v.get('fecha') or ''))
        if fecha.tzinfo is None:
            probs.append(f'#{i}: la fecha necesita zona horaria (ej. 2026-12-10T15:00:00-05:00)')
        elif fecha <= datetime.datetime.now(datetime.timezone.utc):
            probs.append(f'#{i}: la fecha {v["fecha"]} ya pasó')
    except ValueError:
        fecha = None
        probs.append(f'#{i}: fecha inválida {v.get("fecha")!r}')
    redes = [str(r).lower() for r in (v.get('redes') or ['instagram', 'facebook'])]
    malas = [r for r in redes if r not in REDES]
    if malas:
        probs.append(f'#{i}: redes desconocidas {malas}')
    if probs:
        return None, probs
    utc = fecha.astimezone(datetime.timezone.utc)
    clave = hashlib.sha1(f'{os.path.abspath(archivo)}|{utc.isoformat()}'.encode()).hexdigest()[:10]
    return {'archivo': archivo, 'tipo': TIPOS[ext], 'titulo': titulo, 'caption': str(v.get('caption') or ''),
            'utc': utc, 'redes': redes, 'id': f'pauta-video-{clave}'}, []


def subir(v):
    nombre = re.sub(r'[^a-z0-9]+', '-', v['titulo'].lower()).strip('-')[:60] or 'video'
    up = llamar('/api/subir/firmar', {'files': [{'name': nombre + os.path.splitext(v['archivo'])[1].lower(),
                                                 'type': v['tipo']}]}, t=60)['uploads'][0]
    r = subprocess.run(['curl', '-s', '-o', '/dev/null', '-w', '%{http_code}', '-m', '900', '-X', 'PUT',
                        '-H', f'Content-Type: {v["tipo"]}', '--data-binary', f'@{v["archivo"]}', up['signedUrl']],
                       capture_output=True, text=True)
    if r.stdout != '200':
        raise RuntimeError(f'la subida respondió {r.stdout or "sin respuesta"}')
    return up['publicUrl']


def importar(v, url):
    pieza = {'id': v['id'], 'titulo': v['titulo'], 'formato': 'reel', 'red_principal': v['redes'][0],
             'caption': v['caption'], 'video': url, 'fecha': v['utc'].strftime('%Y-%m-%dT%H:%M:%S.000Z'),
             'redes': v['redes']}
    return llamar('/api/guiones/importar', {
        'year': v['utc'].year, 'month': v['utc'].month,
        'guiones': {'generado': datetime.date.today().isoformat(), 'nota': 'Videos de pauta subidos por Claude',
                    'piezas': [pieza]}})


def main():
    args = [a for a in sys.argv[1:] if a != '--previa']
    previa = '--previa' in sys.argv[1:]
    if len(args) != 1:
        sys.exit(__doc__)
    lista = json.load(open(args[0]))
    if not isinstance(lista, list) or not lista:
        sys.exit('LISTA.json debe ser una lista con al menos un video')
    videos, probs = [], []
    for i, v in enumerate(lista, 1):
        n, p = revisar(v, i)
        probs += p
        if n:
            videos.append(n)
    if probs:
        sys.exit('No subí nada. Corrige esto primero:\n- ' + '\n- '.join(probs))
    avance_f = os.path.join(os.path.dirname(os.path.abspath(args[0])), 'videos_subidos.json')
    avance = json.load(open(avance_f)) if os.path.exists(avance_f) else {}
    for v in videos:
        quito = v['utc'].astimezone(datetime.timezone(datetime.timedelta(hours=-5))).strftime('%d/%m %H:%M')
        print(f'· {v["titulo"]} → {quito} (Ecuador) en {", ".join(v["redes"])}', flush=True)
        if previa:
            continue
        hecho = avance.get(v['id'], {})
        try:
            if not hecho.get('url'):
                hecho['url'] = subir(v)
                avance[v['id']] = hecho
                json.dump(avance, open(avance_f, 'w'), indent=1)
            if not hecho.get('importado'):
                r = importar(v, hecho['url'])
                print('  importado:', {k: r.get(k) for k in ('created', 'updated', 'skipped', 'omitidas')}, flush=True)
                hecho['importado'] = True
                avance[v['id']] = hecho
                json.dump(avance, open(avance_f, 'w'), indent=1)
            else:
                print('  ya estaba subido e importado', flush=True)
        except Exception as e:
            print('  ERROR:', str(e)[:300], flush=True)
    if previa:
        print('Previa: no se subió nada.')
    else:
        listos = sum(1 for v in videos if avance.get(v['id'], {}).get('importado'))
        print(f'{listos} de {len(videos)} videos quedaron como borrador en la app. Apruébalos ahí para programarlos.')


if __name__ == '__main__':
    main()
