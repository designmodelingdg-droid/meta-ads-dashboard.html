# Recibo · auditoría corta del canal
Fecha: 2026-12-13 · Estado: borrador
Qué es: revisión del canal @DesignModelingDG en 5 frentes, con top 5 y bottom 5 por vistas y un experimento de 4 semanas.
Para qué: la meta «que cada video largo y short del mes salga de la matriz como borrador aprobable» y fijar un punto de partida para medir.
Datos que usé: `datos-canal.json` (yt-dlp --flat-playlist de /videos y /shorts, 2026-12-13: 146 largos con título, duración y vistas totales redondeadas; 860 shorts con título). Puntajes de título: `titulo.mjs` de la skill empaque (`titulos-experimento.json`). Cálculos: `auditoria.json`. Fechas de yt1 a yt5: las del plan en calendario-diciembre.json.
Supuestos: se usaron las reglas de `auditoria.mjs` a mano porque el script se negó por falta de fechas (`auditoria-script-salida.txt`). yt2, yt3 y yt5 se dejaron fuera por tener menos de 10 días según el plan.
Falta: [FALTA: fechas, likes y comentarios por video: el detalle con yt-dlp pidió inicio de sesión («Inicia sesión para confirmar que no eres un bot»)] · [FALTA: transcripción de los primeros 20 s de 4 videos] · [FALTA: CSV de retención de YouTube Studio] · [FALTA: vistas a 7 días].
Siguiente paso: Dayana aprueba o cambia el experimento y decide si se proponen los títulos de yt4, yt6 y yt7. Para tener los frentes que faltan, correr la Action «YouTube · canal» con accion=videos o exportar la tabla de Studio y repetir `auditoria.mjs analizar`.
Video: canal completo
Rasgos: formato=largo
