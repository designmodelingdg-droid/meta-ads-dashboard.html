# Ganchos de la semana del 14 al 20-dic-2026 · BORRADOR

Borrador de Cobre (agente de Instagram). No se publica, no se programa y no toca la matriz: si Dayana aprueba un
gancho, se pasa a la pieza con `scripts/sumar_piezas.py --reemplazar` (ver «Con la matriz de DMA» en `CLAUDE.md`).

**Qué piezas:** los reels del Grupo 1 (feed) de `matriz-viral/matriz/calendario-diciembre.json` con fecha entre el
14 y el 20-dic. Son tres. `nav-regalo-reel` (16-dic) no entra: el 30-nov pasó a historias (Grupo 5).

**Cómo se midió:** `gancho.mjs` de la skill `reel` exportada (`.claude/skills/reel/scripts/`), con
`--memoria memoria/ganchos.json` (memoria nueva: sin pesos propios, umbral de fábrica). Seis señales de 0 a 10;
el puntaje ordena borradores y **no predice vistas ni comentarios**. Dos vueltas, como manda la skill. La salida
completa está en los `.json` de esta carpeta.

## Resumen

| Pieza | Gancho actual | Puntaje | Mejor alternativa | Puntaje |
|---|---|---|---|---|
| `nav-fragmento-clase-1-reel` (lun 14) | «Así se ve por dentro un curso de $46.50» | 64 · pulir | «Antes de pagar $46.50 por un curso, mira una clase por dentro.» | 70 · pulir |
| `dic-gabriel-ratios-robot-reel` (mar 15) | «Tu modelo en Robot da ratios de 1,4… y no sabes si es la sección o los apoyos.» | 65 · pulir | «¿Ratio de 1,4? No subas el perfil: revisa los apoyos.» | 79 · listo |
| `dic-que-es-mcp-reel` (mié 16) | «Le preguntas a la IA por tu proyecto y te responde de memoria. No ve tu modelo.» | 42 · rehacer | «Mito: la IA ya ve tu modelo de Revit.» | 81 · listo |

## 1 · `nav-fragmento-clase-1-reel` · lun 14-dic · venta, promo de Navidad (NAVIDAD)

| Gancho | Patrón (script) | Puntaje | Vuelta |
|---|---|---|---|
| Actual: «Así se ve por dentro un curso de $46.50» (campo `hook`, sin el 👇) | otro | 64 · pulir | — |
| **A** «Antes de pagar $46.50 por un curso, mira una clase por dentro.» | advertencia | **70 · pulir** | 2 |
| **B** «¿Dijiste que no a una nave industrial porque no sabías calcularla en SAP2000?» | pregunta-directa | 49 · rehacer | 1 |

- Ninguno llega a «listo» tras 2 vueltas. Lo que sigue flojo: el precio dicho en voz alta suma sílabas
  («cuarenta y seis con cincuenta») y el gancho pasa de 18. Lo dejo así porque el precio es el dato de la pieza.
- B es más débil en el script, pero es el que cumple el cambio del 30-nov aprobado por Dayana («lleva un dolor o un
  dato antes de la oferta») y repite la primera línea del caption actual. A cumple con el dato (precio).
- Descarté «Esta clase de naves en SAP2000 cuesta $46.50 hasta el 5 de enero» (66): lo que cuesta $46.50 es el
  curso, no la clase.
- **Hallazgos en la matriz (no los toqué):**
  - El caption dice «un fragmento **real** de la clase»: choca con la regla «nunca "real" en copy público». Propuesta:
    «un fragmento de la clase de naves industriales en SAP2000».
  - El campo `hook` sigue siendo el de antes del cambio del 30-nov; solo se cambió la primera línea del caption.
  - [FALTA: confirmar qué curso es el clip: el caption dice «naves industriales en SAP2000» y el `guion_reel`
    dice «naves industriales en acero» y «Nombre exacto del curso»]. B nombra SAP2000: no sale sin esa confirmación.

## 2 · `dic-gabriel-ratios-robot-reel` · mar 15-dic · problema (ACERO + TEMARIO)

| Gancho | Patrón (script) | Puntaje | Vuelta |
|---|---|---|---|
| Actual: entrada A «Tu modelo en Robot da ratios de 1,4… y no sabes si es la sección o los apoyos.» | otro | 65 · pulir | — |
| **A** «¿Ratio de 1,4? No subas el perfil: revisa los apoyos.» | pregunta-directa | **79 · listo** | 2 |
| **B** «Ratio de 1,4: 3 cosas antes de subir el perfil.» | advertencia | **78 · listo** | 2 |

- En la vuelta 1, las versiones largas sacaron 71 (contra-consejo) y 63: pasaban de 18 sílabas.
- Las dos alternativas salen del caption aprobado (las 3 revisiones: apoyos, longitudes de pandeo, viento). No
  agregan datos técnicos nuevos; igual pasan por la regla 0 (Gabriel revisa).
- B sirve de portada y de texto en pantalla de 0 a 3 s, junto a la portada aprobada «Ratio 1,4: ¿perfil o modelo?».
- **Hallazgo en la matriz (no lo toqué):** el `guion_reel` pone **«En pantalla: CASO REAL»**. Es texto público:
  choca con la regla de «real». Propuesta: «CASO DE UN ALUMNO».

## 3 · `dic-que-es-mcp-reel` · mié 16-dic · educar (MCP)

| Gancho | Patrón (script) | Puntaje | Vuelta |
|---|---|---|---|
| Actual: «Le preguntas a la IA por tu proyecto y te responde de memoria. No ve tu modelo.» | otro | 42 · rehacer | — |
| **A** «Mito: la IA ya ve tu modelo de Revit.» | mito | **81 · listo** | 2 |
| **B** «¿Por qué la IA te responde de memoria cuando le preguntas por tu modelo de Revit?» | pregunta-directa | 69 · pulir | 1 |

- El actual pierde en «concreto» (3) y «arranque» (3,5): no nombra el programa. Las dos alternativas dicen «Revit».
- A deja la respuesta para la toma 2 («Sin un conector, te responde de memoria» sacó 77 · listo en la vuelta 1, pero
  con 26 sílabas). Encaja con el guion actual sin cambiar las tomas 2 a 7.
- La afirmación técnica de fondo ya está en `fuentes_tecnicas` de la pieza (MCP, estándar abierto publicado por
  Anthropic en noviembre de 2024). Va igual a la regla 0 antes de grabar.
- Se graba el lun 14-dic con Gabriel: si Dayana aprueba A, se graba como primera frase ese día.

## Bloque para copiar (solo las alternativas)

```
14-dic · nav-fragmento-clase-1-reel
A  Antes de pagar $46.50 por un curso, mira una clase por dentro.
B  ¿Dijiste que no a una nave industrial porque no sabías calcularla en SAP2000?

15-dic · dic-gabriel-ratios-robot-reel
A  ¿Ratio de 1,4? No subas el perfil: revisa los apoyos.
B  Ratio de 1,4: 3 cosas antes de subir el perfil.

16-dic · dic-que-es-mcp-reel
A  Mito: la IA ya ve tu modelo de Revit.
B  ¿Por qué la IA te responde de memoria cuando le preguntas por tu modelo de Revit?
```

¿Lo apruebas? (Dime cuál de cada pieza; con tu «sí» lo paso a `{"piezas":[...]}` y lo sumo a la matriz).
