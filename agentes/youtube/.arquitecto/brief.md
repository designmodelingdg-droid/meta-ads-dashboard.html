# Brief · agente de YouTube de Design Modeling Academy (DMA)
Fase: entregado · Actualizado: 2026-12-13 · Tipo: exprés

Exprés sin preguntas: Dayana (jefa de marketing) dio el «sí» por adelantado. Todo sale de los archivos del repo; lo
que no estaba escrito va en «Supuse esto» o como `[FALTA: …]`.

## Lo que sabemos
- Quien aprueba es Dayana, jefa de marketing de DMA; nada se publica ni se reprograma sin su «sí» (NOMBRE, REGLAS).
- Negocio: Design Modeling Academy (DMA), academia online de BIM + IA para ingenieros civiles y arquitectos de LATAM, con base en Quito, Ecuador (NEGOCIO; matriz-viral/CLAUDE.md).
- Oferta: Máster Internacional en BIM Management e IA (producto ancla, nunca se cotiza por contenido); Especialización en Diseño Estructural BIM en Acero (entrada); Diplomado de Cálculo Estructural; lead magnets gratis (test de nivel BIM, calculadora de zapatas, memoria de cálculo, cotizador, conector MCP) (OFERTA; BRAND-KIT-DMA.md, calendario-diciembre.json).
- Público: ingenieros civiles y arquitectos de LATAM que ya modelan y quieren dejar de ser solo modeladores; los cinco perfiles que compran de COMPRADORES-VS-NO.md (PUBLICO).
- Canal: @DesignModelingDG, «Design Modeling Academy», id UCXsKE2hABYFeFNgx2vPIg-g. Sale del repo (matriz-viral/CLAUDE.md, STATUS.md, scripts/comentarios_otras_redes.py) y se confirmó con yt-dlp el 2026-12-13: los títulos más nuevos coinciden con yt1, yt2, yt3 y yt5 de calendario-diciembre.json (CANAL).
- Formato: mezcla. Videos largos 16:9 de 3 a 5 min sacados del workshop «IA conectada a Revit» (17-nov) y Shorts verticales que son los reels de la matriz (FORMATO; calendario-diciembre.json → youtube_largos).
- Publicación en diciembre: largos a las 10:00 (Ecuador) los martes y viernes; shorts a las 18:00 lunes, miércoles y jueves (DIA_PUBLICACION; youtube_largos.nota y nota_shorts).
- Docente a cámara: Gabriel (Ing. Gabriel Pantoja). Edita Daniela (calendario-diciembre.json → grabaciones_gabriel).
- Voz: cercana y técnica, de tú. Abre con un error concreto que cuesta plata o prestigio, da un dato verificable y comparativo, cierra con una pregunta que obliga a comentar (TRATO, VOZ_TONO; matriz-viral/CLAUDE.md y reglas_del_mes).
- Ejemplos de voz: guiones de Gabriel en guiones-completos.json (dic-selfie-revit-no-bim-reel, dic-selfie-chatgpt-firma-reel, dic-gabriel-ratios-robot-reel) (VOZ_EJEMPLOS).
- En YouTube y TikTok no hay mensajes automáticos por palabra: el CTA de Shorts es una pregunta abierta sin palabra clave y la tarea diaria de comentarios contesta con el enlace (Dayana, 1-dic) (REGLAS).
- Reglas de Dayana para el copy (REGLAS, NO_HACER, MARCA_NO): el Máster BIM+IA nunca muestra precio; Acero $225 solo en pauta y en correo; nunca la palabra «real» en copy público (las citas de alumnos sí); nunca nombrar clientes; DMA no hace construcción; toda afirmación técnica se verifica antes de publicar; nada se publica ni se reprograma sin el «sí» de Dayana.
- Colores: navy #0D1E3A, cobre #D78631, naranja #E8893A. Tipografías: Bebas Neue y Montserrat (pedido de este encargo).
- Transcripción: faster-whisper en la nube o Whisper local (TRANSCRIPCION).
- Conectores: ninguno por ahora. YOUTUBE_API_KEY no está definida en este entorno (comprobado con `test -n`, sin leerla) (CONECTORES).
- Sin guardia (decisión de Dayana): el agente puede usar yt-dlp, WebFetch de YouTube, Apify y la API para ver todo lo de YouTube; se mantiene no publicar, mandar ni gastar sin su «sí» y no pedir ni imprimir llaves.
- Conectado a la matriz del mes: los videos y shorts salen de calendario-<mes>.json + guiones-completos.json y se entregan en trabajo/<fecha>-<id-de-pieza>/ (pedido de Dayana).
- Punto de partida medido el 2026-12-13 con yt-dlp (listas planas del canal): 146 videos largos y 860 shorts; mediana de vistas de los 146 largos = 408,5; mediana de los 12 largos más recientes con 10 días o más = 147,5. Las vistas de esa lista vienen redondeadas por YouTube; los shorts no traen vistas en la lista (PUNTO_DE_PARTIDA).

## Supuse esto
- NOMBRE = «Dayana» (ella aprueba y el agente le habla a ella); el canal es de la empresa.
- NOMBRE_AGENTE = «el agente de YouTube de DMA».
- IDIOMA = español de LATAM; TRATO = tú (así escribe todo el repo, al equipo y al público).
- DURACION_OBJETIVO = largos de 3 a 5 min y shorts de 30 a 60 s, porque así es el plan de diciembre; no es una meta medida.
- HORAS_SEMANA queda en [FALTA]: el canal lo hacen Gabriel y Daniela y nadie anotó horas.
- METRICA_PRINCIPAL = vistas a los 7 días de cada video largo, con los comentarios al lado, porque la matriz de DMA premia comentarios y el canal todavía no tiene retención exportada.
- FRECUENCIA = cada lunes (la matriz se refresca lunes y viernes).
- EDITOR = Daniela; el programa no está escrito en el repo (allí hay flujos con Remotion y HyperFrames).
- PPM = 165 (valor de partida del plugin; se mide con la primera transcripción de Gabriel).
- REFERENTES: solo BIM Pure (Nicolas Catellier) está confirmado en matriz-viral/CLAUDE.md; el resto queda en [FALTA].
- MARCA_FRASE y DIFERENCIA salen de BRAND-KIT-DMA.md y matriz-viral/CLAUDE.md.
- No hay CLAUDE.md en la raíz del repo; se usaron matriz-viral/CLAUDE.md, el brand kit, COMPRADORES-VS-NO.md y los agentes de .claude/agents/ (la regla de «real» está en .claude/agents/programador-dma.md y marketing-dma.md).
- Los colores de este encargo (navy #0D1E3A, cobre #D78631, naranja #E8893A) no coinciden con la paleta de BRAND-KIT-DMA.md (#003e5c, #ca7520…). Manda la del encargo, que es la que usan imagen-marca-dma y las plantillas de video; queda anotado.

## Falta
- [FALTA: horas reales por semana de Gabriel y Daniela para YouTube]
- [FALTA: meta numérica de YouTube que fije Dayana (vistas, suscriptores o comentarios)]
- [FALTA: retención a los 30 s y CTR de los últimos videos (export de YouTube Studio)]
- [FALTA: fecha, likes y comentarios por video: YouTube pidió inicio de sesión a yt-dlp desde la nube; sale con la Action «YouTube · canal» (accion=videos) o con el export de Studio]
- [FALTA: 2 a 4 canales referentes de YouTube en español, además de BIM Pure]

## Conectores
- Ninguno. Variable prevista: YOUTUBE_API_KEY (vacía en env.example). El repo ya tiene la Action «YouTube · canal» (`.github/workflows/youtube.yml` + `scripts/youtube_api.py`, OAuth del canal en secretos de GitHub).

## Revisión
- 2026-12-13 · la misma sesión, sin subagentes · NO PASA solo en los puntos 11 y 12 de la lista (guardia, yt-dlp, WebFetch y videos.csv con datos), a propósito por la decisión de Dayana de ir sin guardia; el resto PASA. Detalle en ESTADO.md.

- 13-dic · Dayana: Acero se queda en $225 (pauta y correo); colores = los del manual de marca (BRAND-KIT-DMA.md), y en video la paleta de video ya aprobada. Resuelto.
