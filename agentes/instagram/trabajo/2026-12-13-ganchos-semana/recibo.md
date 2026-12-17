# Recibo · ganchos de la semana del 14 al 20-dic
Fecha: 2026-12-13 · Estado: borrador
Qué es: gancho actual puntuado y 2 alternativas puntuadas para los 3 reels del feed del 14 al 20-dic (demo del agente).
Para qué: comentarios por pieza del feed por encima de 20 en diciembre (memoria/metas.md).
Datos que usé: matriz-viral/matriz/calendario-diciembre.json (grupo 1, piezas del 14 al 20-dic) y guiones-completos.json (campos `hook`, `caption`, `guion_reel`, `notas_produccion`, `fuentes_tecnicas`), leídos el 2026-12-13; reglas de «real» de .claude/agents/marketing-dma.md (Dayana, 10-dic-2026); cambio del 30-nov en calendario-diciembre.json.
Supuestos: el «gancho actual» es el campo `hook` de guiones-completos.json; en el reel de ratios es la entrada A (IG/FB). Al puntuar quité el emoji 👇 del hook de la promo (en voz no se dice). `nav-regalo-reel` no entra porque pasó a historias el 30-nov.
Falta: [FALTA: qué curso es el clip de nav-fragmento-clase-1-reel (SAP2000 o acero)]; verificación técnica de Gabriel (regla 0) antes de grabar o publicar.
Siguiente paso: Dayana elige un gancho por pieza; con su «sí» se arma pieza.json y se suma con `python3 scripts/sumar_piezas.py … --reemplazar` + `python3 scripts/verificar_matriz_mes.py --mes 2026-12`. Aparte, decide si se corrigen los dos «real» del copy público (caption de nav-fragmento-clase-1-reel y «CASO REAL» en pantalla del reel de ratios).
Voz: humanizar/detectar.mjs sobre las 6 alternativas: 89/100 · «casi»; señal baja: ritmo (2,8), que mide frases de un texto corrido y aquí es una lista de ganchos sueltos. Sin muletillas ni vetadas, voz 10/10. No pasé por editor-de-voz: no llega a 60 palabras por pieza.
Medido: gancho.mjs (skill reel exportada) con --memoria memoria/ganchos.json, 2 vueltas; salidas en ganchos-*.json y v2-*.json. Sin ritmo.mjs: no hay guion nuevo.
Salida: no salió
