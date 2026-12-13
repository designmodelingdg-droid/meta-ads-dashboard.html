# Brief · agente de Instagram de Dayana
Fase: entregado · Actualizado: 2026-12-13 · Tipo: exprés

## Lo que sabemos
- Lo usa Dayana, jefa de marketing de Design Modeling Academy (DMA); ella dio el «sí» para instalarlo (NOMBRE, NEGOCIO)
- Academia online de BIM + IA para ingenieros civiles y arquitectos de LATAM, desde Quito (OFERTA, matriz-viral/CLAUDE.md)
- Producto ancla: Máster BIM Management + IA, sin precio en contenido; entrada: Especialización en Acero con Tutor IA (OFERTA, REGLAS)
- Público: los cinco perfiles que compran de matriz-viral/matriz/COMPRADORES-VS-NO.md (PUBLICO)
- Se le habla de tú al público y a Dayana; tono cercano y técnico (TRATO, VOZ_TONO; captions de guiones-completos.json)
- Cuenta: @design_modeling_dg (USUARIO_IG, dato del encargo)
- Gabriel es el docente que sale a cámara (MUESTRA_CARA = sí, dato del encargo)
- Colores navy #0D1E3A, cobre #D78631, naranja #E8893A; Bebas Neue + Montserrat (MARCA_COLORES, dato del encargo)
- Un post de feed de Instagram al día; el calendario de diciembre lo cumple: 1 post diario del 1-dic al 6-ene (PIEZAS_SEMANA = 7, FORMATOS)
- Métricas: matriz-viral/matriz/matriz.json, Graph API de Meta, Action lunes y viernes (FUENTE_METRICAS, FRECUENCIA)
- Punto de partida: noviembre 2.877 vistas, 7,3 comentarios y 14,1 guardados por pieza; octubre 7.632 / 36,2 / 213,9 (PUNTO_DE_PARTIDA; kpis_mensuales de calendario-diciembre.json, desde matriz.json del 20-nov)
- Meta de diciembre: más de 20 comentarios por pieza del feed (METAS, METRICA_PRINCIPAL)
- Palabras clave vivas: se leen en matriz-viral/fuentes/openreply/campanas.json (REGLAS)
- Reglas fijas del encargo: Máster sin precio; Acero $225 solo en pauta y correo; nunca «real» en copy público (citas de alumnos sí); nunca nombrar clientes; DMA no hace construcción; toda afirmación técnica se verifica antes de publicar; un post de feed al día; nada se publica ni se reprograma sin el «sí» de Dayana (REGLAS, NO_HACER, MARCA_NO)
- Promo de Navidad: el precio de $46.50 sí va en público por decisión de Dayana (plan del 25-nov, estrategia_comercial de calendario-diciembre.json); el Máster sigue sin precio (REGLAS)
- Conectores: ninguno; los datos ya están en el repo (CONECTORES)
- Sin guardia: Dayana necesita ver todo de Instagram, YouTube y demás (decisión del encargo; se quitó la guardia y las reglas que prohibían bajar datos)
- Conectado a la matriz del mes: las piezas salen de calendario-<mes>.json + guiones-completos.json y vuelven por scripts/sumar_piezas.py + scripts/verificar_matriz_mes.py (pedido de Dayana)

## Supuse esto
- NOMBRE = «Dayana»: es quien aprueba todo; así las reglas dicen «el sí de Dayana».
- NOMBRE_AGENTE = «Cobre»: corto, ligado al color de marca.
- IDIOMA español, VARIANTE español neutro de LATAM (equipo en Quito), ZONA_HORARIA America/Guayaquil (el calendario programa a las 10:00 de Ecuador).
- TIPO_CUENTA profesional: la Graph API la lee, y eso solo pasa con cuentas profesionales.
- PALABRA_CLAVE = «ninguna» en el campo del instalador (acepta una sola palabra): en DMA cada pieza trae la suya en el campo `palabra` de la matriz. En CLAUDE.md se aclaró a mano.
- EMOJIS: pocos (👇 y uno temático), sacado de los captions de diciembre.
- PILARES: los tres salen del reparto 50/20/30 (problema / solución / objeciones y testimonios) y de los ganadores de noviembre.
- Acero $225: así lo dice la skill matriz-mensual (sección 0b) y el encargo; .claude/agents/marketing-dma.md habla de $499,99 → $199,99 en correo y DM. No lo resolví: se lo pregunto a Dayana en ESTADO.md.
- No hay CLAUDE.md en la raíz del repo (se pidió leerlo): usé matriz-viral/CLAUDE.md, el brand kit y los agentes marketing-dma y programador-dma para las reglas.
- MARCA_COLORES: los del encargo. El BRAND-KIT-DMA.md tiene otra familia (#003e5c / #ca7520) para web y documentos; los del encargo están cerca de la familia de pieza social (#0E2438 / #EE8A3C).
- REFERENTES: @bimpure (confirmado) + competencia de competencia.json.

## Falta
- [FALTA: horas reales de producción por semana del equipo (Dayana, Daniela y Gabriel)] (HORAS_SEMANA)
- [FALTA: precio de Acero que vale hoy en correo: $225 (matriz-mensual) o $199,99 (marketing-dma)]

## Conectores
- ninguno (los datos ya están en el repo: matriz.json, campanas.json, competencia.json)

## Revisión
- 2026-12-13 · la misma sesión, sin subagentes (lista de agents/revisor.md) · vuelta 1 NO PASA (memoria/voz.md:25, «DMA» parecía un campo sin rellenar) · vuelta 2 PASA. Pendientes en ESTADO.md.

- 13-dic · Dayana: Acero se queda en $225 (pauta y correo); colores = los del manual de marca (BRAND-KIT-DMA.md), y en video la paleta de video ya aprobada. Resuelto.
