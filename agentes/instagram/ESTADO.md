# Estado · Cobre
Estado: agente instalado el 2026-12-13, sin guardia y conectado a la matriz del mes. Primera entrega en borrador: ganchos de los reels del 14 al 20-dic.

## Qué se hizo
- 2026-12-13 · Instalé el agente con instalar.mjs: 20 archivos nuevos, 0 actualizados (copia en .respaldo/), 0 tuyos sin tocar.
- 2026-12-13 · Exporté 14 skills del plugin a `.claude/skills/` con exportar.mjs (72 archivos). Ninguna usa `${CLAUDE_PLUGIN_ROOT}`; cada script lee sus `assets/` de su propia carpeta.
- 2026-12-13 · Quité la guardia: borré `.claude/hooks/guardia.mjs` y `guardia-reglas.json` y el bloque `hooks` de `.claude/settings.json`. Cambié las reglas de «sin scraping» en `CLAUDE.md` (regla 3), `.claude/rules/trabajo.md`, `.claude/rules/publicar.md`, `.claude/agents/estratega.md` y `memoria/referentes.md`.
- 2026-12-13 · Agregué a `CLAUDE.md` la sección «Con la matriz de DMA» y la línea de GoHighLevel en «Conectores».
- 2026-12-13 · Revisión con la lista de `agents/revisor.md` del plugin, hecha en la misma sesión (sin subagente): vuelta 1 NO PASA (`memoria/voz.md:25`: «DMA» entre comillas angulares parecía un campo sin rellenar), vuelta 2 PASA.
- 2026-12-13 · Demo: `trabajo/2026-12-13-ganchos-semana/` (borrador).

## Qué sigue
- Dayana elige un gancho por reel en `trabajo/2026-12-13-ganchos-semana/ganchos.md`. Con su «sí», se pasa a la matriz con sumar_piezas.py --reemplazar + verificar_matriz_mes.py.
- Dayana decide si se corrigen dos «real» en copy público de la matriz: el caption de `nav-fragmento-clase-1-reel` («un fragmento real de la clase») y el texto en pantalla «CASO REAL» de `dic-gabriel-ratios-robot-reel`.
- Pedir la primera pieza: los captions de los reels de la semana del 14 al 20-dic, revisados con revisar-caption y con el mejor gancho de la demo.
- En una semana, con algunos resultados: «evoluciona mi agente».

## Pendiente (lo que la revisión no pudo cerrar)
- [FALTA: horas reales de producción por semana (HORAS_SEMANA)]. Sin ese dato, `plan-semanal` no puede comprobar la capacidad.
- [FALTA: el precio de Acero que se usa hoy en correo y pauta. La skill matriz-mensual dice $225; .claude/agents/marketing-dma.md dice $499,99 → $199,99 en correo y DM. El agente quedó con $225, como pidió el encargo.]
- [FALTA: qué curso es el clip de `nav-fragmento-clase-1-reel` (SAP2000 o acero).]
- Las skills exportadas `auditoria`, `comentar`, `evolucionar`, `mensajes`, `perfil`, `referentes` y `responder` traen la regla «Sin scraping». No las edité para que sigan siendo copia del plugin: `CLAUDE.md` (regla 3) dice que manda la regla de DMA. Si se quiere, se cambian a mano.
- `evolucionar` (revisión semanal programada) contaba con la guardia y con `ARQ_NO_INTERACTIVO=1` para negar acciones hacia afuera en corridas sin persona. Sin guardia, esa red no existe: no programes `evolucionar` sin revisar antes ese bloque.
- `carrusel` (exportar-laminas.mjs) necesita Chrome o Chromium (`CHROME_PATH` en `.env` si no lo encuentra solo).
- `CLAUDE.md` y `.claude/rules/` tienen cambios a mano. Si se vuelve a correr instalar.mjs, los pisa (deja copia en `.respaldo/`): hay que volver a aplicar la sección «Con la matriz de DMA» y los cambios de «sin guardia». La guardia también vuelve a instalarse (hay que borrarla otra vez).
- No existe `CLAUDE.md` en la raíz del repo (el encargo pedía leerlo). Las reglas salieron de `matriz-viral/CLAUDE.md` y de `.claude/agents/marketing-dma.md` y `programador-dma.md`.

## Decisiones
- 2026-12-13 · El agente se armó con la entrevista de Instagram Architect (`.arquitecto/brief.md`), modo exprés, con el «sí» de Dayana dado de antemano.
- 2026-12-13 · Sin guardia (Dayana: necesita ver todo de Instagram, YouTube y demás). Se mantiene: nada se publica, manda, programa ni gasta sin su «sí», y nunca se piden ni se imprimen llaves.
- 2026-12-13 · La programación va por GoHighLevel con `programador-dma`; este agente no programa.

- 13-dic · Dayana: Acero se queda en $225 (pauta y correo); colores = los del manual de marca (BRAND-KIT-DMA.md), y en video la paleta de video ya aprobada. Resuelto.
