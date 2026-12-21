---
name: pauta-diaria
description: Revisa cada mañana la pauta de Meta de Design Modeling Academy (Copiloto, Navidad, Máster y Acero al mínimo), aplica solo los ajustes que Dayana ya autorizó y le deja un parte corto con qué mirar, qué se ajustó y qué necesita su OK. Úsalo cuando llegue la tarea programada «Pauta diaria · Copiloto + Navidad» o cuando Dayana diga «pauta-diaria», «cómo van las campañas», «revisa la pauta de hoy».
---

# Pauta diaria · Copiloto + Navidad

Responde siempre en español, corto y claro. Dayana lee esto en el celular.

## Antes de nada

1. Lee `matriz-viral/memoria/pauta-copiloto.md`. Ahí están las campañas, los ids, las reglas de la prueba y la bitácora.
   - Si no está en la rama por defecto, está en la rama `claude/apify-reel-stats-matrix-iihc3x`: `git fetch origin claude/apify-reel-stats-matrix-iihc3x` y `git show FETCH_HEAD:matriz-viral/memoria/pauta-copiloto.md`.
2. La cuenta es act_1159622151150228. Se trabaja con el conector Higgsfield, con `meta_ads_read` y `meta_ads_write`. Los presupuestos van en centavos.
3. Los cortes son en hora de Ecuador (UTC−5).

## Qué mirar cada día

- **Ayer y los últimos 3 días**, por campaña y por conjunto:
  - gasto;
  - impresiones;
  - CTR;
  - conversaciones de WhatsApp (`onsite_conversion.messaging_conversation_started_7d`);
  - inicios de pago (initiate_checkout);
  - compras (purchase);
  - leads;
  - frecuencia.
- **Copiloto, anuncio por anuncio:**
  - estado (rechazado o en revisión);
  - gasto y CTR;
  - costo por conversación;
  - frecuencia.
- **Que nada se haya caído:**
  - anuncios rechazados;
  - conjuntos con problemas;
  - una campaña que debía estar activa y no gastó nada.
- **Que el gasto total del día no pase de lo previsto** (≈ $25 al día; ver la memoria).
- **Ventas del Copiloto en GHL, solo lectura y si el conector está:** oportunidades nuevas en el pipeline del Copiloto y su estado, ganada o abandonada. No se bajan nombres, teléfonos ni correos.

## Qué puedes ajustar sin preguntar (autorizado por Dayana el 15-dic-2026)

Solo dentro del **Copiloto** y siguiendo las reglas de la memoria:

- **Antes de las 72 h desde el 16-dic:** no se toca nada, salvo un anuncio rechazado. Lo reportas, no lo rehaces.
- **Desde el día 4 (19-dic), pausar un anuncio** si cumple cualquiera de estas condiciones:
  - gastó ≥ $4 y su CTR está por debajo de 0,8 %;
  - cada conversación le sale a más de $2,50.
- **Nunca dejes un conjunto sin anuncios activos.**
- **Mover presupuesto entre el conjunto de WhatsApp y el de landing del Copiloto,** con estas condiciones:
  - la suma sigue en $10 al día;
  - un lado lleva 3 días claramente mejor;
  - el cambio no pasa del 30 %;
  - WhatsApp nunca baja de $2.01.
- **Navidad termina sola el 5-ene.** Si el 6-ene sigue gastando, se pausa.

Cada cambio se verifica con un `get` después de hacerlo y se anota en la bitácora.

## Qué NO haces sin su OK (se lo propones en el parte)

- Subir el gasto total de la cuenta.
- Tocar presupuestos o estados de Navidad, Máster o Acero. Máster y Acero se quedan encendidos al mínimo: ella lo pidió así y corrigió cuando se apagaron.
- Crear campañas, conjuntos o anuncios, o cambiar textos y públicos.
- Pausar la campaña entera del Copiloto. Ya no hay «decisión del día 7»: la quitó Dayana el 21-dic porque la oferta y los anuncios ya se cambiaron.
- **Desde el 21-dic, en el Copiloto no se hace ningún cambio** (ni pausar anuncios, ni mover presupuesto) salvo un anuncio rechazado. Dayana: «no se pueden hacer tantos cambios en Meta porque si no baja el alcance». Solo se reporta; si algo pide un cambio, se le pregunta.
- Escribir a nadie por WhatsApp, correo o redes.

## El parte diario

Va corto, en este orden:

1. **Una línea:** cómo vamos.
   - Ejemplo: «Ayer se gastaron $24,80; el Copiloto trajo 9 conversaciones a $0,66 y 0 ventas».
2. **Tabla por campaña:** gasto de ayer, resultado principal y costo por resultado.
3. **Lo que ajustaste,** con el porqué.
   - Si no ajustaste nada: «No toqué nada».
4. **Qué revisar hoy, a mano:**
   - las conversaciones del bot que no cerraron;
   - las oportunidades del Copiloto en GHL;
   - si alguien compró y le llegó el acceso.
5. **Lo que necesita su OK,** como pregunta directa al final.

Escribe sin jerga: «costo por conversación», no «CPR».

Cifras solo de la API. Lo que no tengas lo dices («sin dato»). No inventas nada.

## Al terminar

Agrega una línea a la «Bitácora» de `matriz-viral/memoria/pauta-copiloto.md`:

`- **DD-mes:** gasto de ayer; resultados; cambios; pendiente.`

Haz commit y empuja a `claude/apify-reel-stats-matrix-iihc3x` sin forzar. Si el push choca, haz `git fetch` + `merge` y vuelve a empujar.

Repositorio público: en la bitácora no van montos de ingresos, nombres ni teléfonos.
