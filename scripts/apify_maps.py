#!/usr/bin/env python3
"""Prospección B2B con Google Maps (Apify), con tope duro de gasto.

    python3 scripts/apify_maps.py matriz-viral/pedidos/apify-maps.json

Pedido: {"modo": "buscar", "busquedas": [...], "lugar": "Guayaquil, Ecuador",
         "por_busqueda": 2, "tope_usd": 0.20, "motivo": "..."}
        {"modo": "cerrar", "datasets": ["<id>"]}

El repositorio es público: aquí NO se guarda ningún lead. El resultado queda en
el dataset de Apify de la cuenta; el script lo abre en lectura con el ID para
bajarlo desde la sesión y, con "modo": "cerrar", se vuelve a cerrar.
Imprime además lo gastado en Apify este mes (la matriz gasta de la misma cuenta).
"""
import json, os, pathlib, sys, time, urllib.request, urllib.error

TOKEN = os.environ.get("APIFY_TOKEN", "").strip()
API = "https://api.apify.com/v2"
TOPE_MAX = 1.00


def http(url, data=None, method=None):
    req = urllib.request.Request(url, data=json.dumps(data).encode() if data is not None else None,
                                 method=method, headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        print(f"Apify HTTP {e.code}: {e.read().decode()[:400]}")
        raise SystemExit(1)


def gasto_mes():
    try:
        d = http(f"{API}/users/me/limits?token={TOKEN}")["data"]
        uso = d.get("current", {}).get("monthlyUsageUsd")
        lim = d.get("limits", {}).get("maxMonthlyUsageUsd")
        print(f"Apify este mes: gastado ${uso} de ${lim}")
    except Exception as e:  # noqa: BLE001
        print(f"No pude leer el gasto del mes: {e}")


def acceso(ds, modo):
    try:
        d = http(f"{API}/datasets/{ds}?token={TOKEN}", {"generalAccess": modo}, "PUT")["data"]
        print(f"dataset {ds} → {d.get('generalAccess')}")
    except urllib.error.HTTPError as e:
        print(f"dataset {ds} HTTP {e.code} {e.read().decode()[:200]}")


def main():
    if not TOKEN:
        print("Sin APIFY_TOKEN: no se corre nada.")
        return
    p = json.loads(pathlib.Path(sys.argv[1]).read_text(encoding="utf-8"))
    gasto_mes()
    if p.get("modo") == "cerrar":
        for ds in p.get("datasets", []):
            acceso(ds, "RESTRICTED")
        return
    tope = min(float(p.get("tope_usd", 0.20)), TOPE_MAX)
    n = int(p.get("por_busqueda", 2))
    entrada = {
        "searchStringsArray": p["busquedas"],
        "locationQuery": p["lugar"],
        "maxCrawledPlacesPerSearch": n,
        "language": "es",
        "scrapeContacts": False,
        "maxReviews": 0, "maxImages": 0,
        "skipClosedPlaces": True,
    }
    tope_items = n * len(p["busquedas"])
    url = f"{API}/acts/compass~crawler-google-places/runs?token={TOKEN}&maxTotalChargeUsd={tope}&maxItems={tope_items}"
    run = http(url, entrada)["data"]
    rid = run["id"]
    print(f"run {rid} · tope ${tope} · máx {tope_items} lugares")
    for _ in range(90):
        time.sleep(10)
        run = http(f"{API}/actor-runs/{rid}?token={TOKEN}")["data"]
        if run["status"] not in ("READY", "RUNNING"):
            break
    print(f"estado {run['status']} · costo ${run.get('usageTotalUsd')} · dataset {run['defaultDatasetId']}")
    if run["status"] == "SUCCEEDED" or run.get("defaultDatasetId"):
        acceso(run["defaultDatasetId"], "ANYONE_WITH_ID_CAN_READ")
    gasto_mes()


if __name__ == "__main__":
    main()
