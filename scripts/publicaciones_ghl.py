"""Qué salió hoy de verdad en el planificador social de GHL.

Lee las publicaciones del planificador (Social Planner) de ayer a pasado mañana,
hora de Ecuador, y guarda un resumen corto en
matriz-viral/fuentes/ghl/publicaciones.json. Lo lee el widget «Matriz de hoy»
del iPhone de Dayana para decir qué salió, qué está programado y qué falló.

Solo guarda lo que el widget muestra: hora, estado, tipo, red y las primeras
palabras del texto. Nada de contactos ni de métricas.

    GHL_TOKEN=... python3 scripts/publicaciones_ghl.py
"""
import datetime, json, os, sys, urllib.error, urllib.request

TOKEN = os.environ.get("GHL_TOKEN", "").strip()
LOCATION = "nkKbOarn5IwHeMv48uY9"
V2 = "https://services.leadconnectorhq.com"
SALIDA = os.path.join("matriz-viral", "fuentes", "ghl", "publicaciones.json")
ECUADOR = datetime.timezone(datetime.timedelta(hours=-5))
CAB = {"Authorization": f"Bearer {TOKEN}", "Accept": "application/json",
       "Content-Type": "application/json", "Version": "2021-07-28",
       "User-Agent": ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                      "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")}
ESTADOS = {"published": "publicado", "scheduled": "programado", "failed": "fallo",
           "draft": "borrador", "in_progress": "publicando", "pending": "programado",
           "in_review": "en revision"}


def titulo(texto):
    """La primera frase del texto (el gancho), entera: hasta 90 letras."""
    linea = next((l.strip() for l in str(texto or "").splitlines() if l.strip()), "")
    for i, c in enumerate(linea):
        if c in ".?!" and i >= 15:
            linea = linea[:i + 1]
            break
    if len(linea) > 90:
        linea = linea[:90].rsplit(" ", 1)[0] + "…"
    return linea


def pagina(desde, hasta, salto):
    cuerpo = json.dumps({"type": "all", "fromDate": desde, "toDate": hasta,
                         "limit": "50", "skip": str(salto)}).encode()
    r = urllib.request.Request(f"{V2}/social-media-posting/{LOCATION}/posts/list",
                               data=cuerpo, headers=CAB, method="POST")
    with urllib.request.urlopen(r, timeout=40) as x:
        d = json.load(x)
    res = d.get("results") or {}
    return res.get("posts") or [], int(res.get("count") or 0)


def main():
    if not TOKEN:
        sys.exit("ERROR: falta GHL_TOKEN.")
    hoy = datetime.datetime.now(ECUADOR).replace(hour=0, minute=0, second=0, microsecond=0)
    desde, hasta = hoy - datetime.timedelta(days=1), hoy + datetime.timedelta(days=3)
    iso = lambda t: t.astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.000Z")
    posts, salto = [], 0
    try:
        while salto < 300:
            lote, total = pagina(iso(desde), iso(hasta), salto)
            posts += lote
            salto += 50
            if not lote or salto >= total:
                break
    except urllib.error.HTTPError as e:
        # Sin el permiso socialplanner/post.readonly GHL responde 401/403: se avisa y no se pisa el archivo.
        sys.exit(f"ERROR: GHL respondió {e.code} al leer el planificador: {e.read()[:200]!r}")

    dias = {}
    for p in posts:
        if p.get("deleted"):
            continue
        cuando = p.get("publishedAt") or p.get("displayDate") or p.get("scheduleDate")
        if not cuando:
            continue
        t = datetime.datetime.fromisoformat(cuando.replace("Z", "+00:00")).astimezone(ECUADOR)
        texto = titulo(p.get("summary"))
        dias.setdefault(t.strftime("%Y-%m-%d"), []).append({
            "hora": t.strftime("%H:%M"),
            "estado": ESTADOS.get(p.get("status"), str(p.get("status") or "")),
            "tipo": str(p.get("type") or ""),
            "red": str(p.get("platform") or ""),
            "texto": texto,
        })
    for v in dias.values():
        v.sort(key=lambda x: x["hora"])
    os.makedirs(os.path.dirname(SALIDA), exist_ok=True)
    with open(SALIDA, "w", encoding="utf-8") as f:
        json.dump({"generado": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"),
                   "zona": "America/Guayaquil", "dias": dias}, f, ensure_ascii=False, indent=1)
    print(f"{len(posts)} publicaciones leídas → {SALIDA}")


if __name__ == "__main__":
    main()
