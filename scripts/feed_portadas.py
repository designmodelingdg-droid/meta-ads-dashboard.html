#!/usr/bin/env python3
"""Baja las portadas de las últimas publicaciones de @design_modeling_dg con la Graph API oficial
(gratis, mismo META_TOKEN) y arma la cuadrícula del perfil tal como se ve (recorte 3:4), para
diseñar portadas nuevas que encajen con el feed.
Uso: META_TOKEN=... python3 scripts/feed_portadas.py [cuantas=24]
Salida: matriz-viral/fuentes/feed/NN_<shortcode>.jpg, feed.json y cuadricula.jpg"""
import json, os, sys, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "matriz-viral", "fuentes", "feed")
TOKEN = os.environ.get("META_TOKEN", "").strip(); IG = os.environ.get("META_IG_ID", "17841404048578200")
N = int(sys.argv[1]) if len(sys.argv) > 1 else 24
q = urllib.parse.urlencode({"fields": "id,shortcode,media_type,media_product_type,timestamp,permalink,caption,thumbnail_url,media_url", "limit": N, "access_token": TOKEN})
d = json.loads(urllib.request.urlopen(f"https://graph.facebook.com/v20.0/{IG}/media?{q}", timeout=60).read())
os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if f.endswith(".jpg"): os.remove(os.path.join(OUT, f))
items = []
for i, m in enumerate(d.get("data", [])[:N], 1):
    url = m.get("thumbnail_url") or m.get("media_url")
    fn = f"{i:02d}_{m.get('shortcode','x')}.jpg"
    try:
        urllib.request.urlretrieve(url, os.path.join(OUT, fn)); ok = True
    except Exception as e:
        ok = False; print("sin imagen", m.get("shortcode"), e)
    items.append({"n": i, "archivo": fn if ok else None, "shortcode": m.get("shortcode"), "tipo": m.get("media_product_type") or m.get("media_type"),
                  "fecha": m.get("timestamp"), "permalink": m.get("permalink"), "texto": (m.get("caption") or "")[:140]})
json.dump({"cuenta": "design_modeling_dg", "items": items}, open(os.path.join(OUT, "feed.json"), "w"), ensure_ascii=False, indent=1)
# cuadrícula 3 columnas, recorte 3:4 centrado como en el perfil
try:
    from PIL import Image
    W, H = 360, 480; fs = [x for x in items if x["archivo"]]
    g = Image.new("RGB", (W * 3, H * ((len(fs) + 2) // 3)), "white")
    for k, x in enumerate(fs):
        im = Image.open(os.path.join(OUT, x["archivo"])).convert("RGB"); w, h = im.size
        if w / h > 3 / 4: nw = int(h * 3 / 4); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
        else: nh = int(w * 4 / 3); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
        g.paste(im.resize((W, H)), ((k % 3) * W, (k // 3) * H))
    g.save(os.path.join(OUT, "cuadricula.jpg"), quality=82)
except ImportError:
    print("sin Pillow: no se arma la cuadrícula")
print("ok", len(items), "publicaciones")
