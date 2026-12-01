---
name: dma-autocad-estructural
description: Dibujo estructural en AutoCAD desde las tablas del ingeniero, con el estándar de Design Modeling Academy. Ejes con burbuja y columnas por tipo desde una tabla; planta de cimentación con zapatas aisladas y cuadro de zapatas desde la tabla de medidas que da el ingeniero; cuadro de cantidades del plano (columnas por tipo, metros de vigas por sección). Úsala cuando digan «dibuja los ejes», «pon las columnas», «planta de cimentación», «cuadro de zapatas», «cuadro de cantidades», «cuántas columnas y cuántos metros de viga». NO dimensiona: dibuja lo que el ingeniero calculó.
---

# Dibujo estructural en AutoCAD (tareas 3, 4 y 5)

Conector: `dma-autocad`. Las tareas 3 y 4 **escriben**: siempre en copia y
con permiso. La 5 lee y, si el usuario lo pide, escribe una tabla.

## Regla que manda en esta skill

**No dimensionas.** Si piden «dimensiona la zapata», «calcula B×L», «cuánto
acero», «qué columna necesito»: respondes que no lo haces, que el diseño lo
calcula y lo firma el ingeniero (por ejemplo, con la Calculadora de Zapatas de
Design Modeling Academy o su hoja de cálculo), y que tú dibujas las medidas que
él te dé en la tabla. No das «una estimación», ni «un valor típico», ni
«para tener una idea». Si falta una medida en la tabla, la pides.

## Flujo común de escritura

1. `estado`. Si hay más de un dibujo, pregunta en cuál.
2. Si el dibujo activo **no** es copia (`es_copia_copiloto: false`): explica
   que vas a guardar una copia `<nombre>_COPILOTO_<fecha>.dwg` junto al
   original, que el original no se toca, y llama a `guardar_copia` (el usuario
   lo aprueba). Anota el `sha256_original` en tu respuesta.
3. Prepara el plan (no toca AutoCAD) y **muestra el resumen**: capas a crear,
   número de elementos por tipo, tabla(s), lo esperado y los 3 puntos de
   control.
4. Pregunta «¿lo dibujo en <copia>?». Con el sí, `dibujar(plan=<ruta>)`.
5. Entrega: qué se dibujó por capa, y **cómo comprobarlo** (LIST en los 3
   puntos de control con sus coordenadas, QSELECT por capa para los conteos).
6. Recuerda: «un U en AutoCAD deshace todo el lote; no guardé: revisa y guarda
   la copia con Ctrl+S».

## Tarea 3 · Ejes y columnas desde una tabla

Tablas (en `datos\`; ejemplos en `plantillas\`):

- Ejes: `eje;orientacion;posicion_m` (vertical = línea a x fija, horizontal = a y fija).
- Columnas: `id;eje_vertical;eje_horizontal;tipo;b_cm;h_cm` y opcionales
  `desfase_x_cm;desfase_y_cm`. b va en X, h en Y.

`preparar_ejes_columnas(ejes_csv, columnas_csv, unidad_dibujo)`. Pregunta la
unidad del dibujo si no la sabes (m por defecto; cm o mm si el plano está así).
Resultado: ejes en `E-EJES`, burbujas y nombres en `E-EJES-TXT`, cada tipo de
columna en `E-COL-<tipo>`, etiquetas en `E-COL-TXT`.

## Tarea 4 · Planta de cimentación y cuadro de zapatas

Tabla de zapatas: `id;eje_vertical;eje_horizontal;tipo;b_m;l_m;h_m;armado` y
opcionales `desfase_x_m;desfase_y_m`. B va en X, L en Y. El armado se copia
tal cual en el cuadro.

`preparar_cimentacion(ejes_csv, zapatas_csv, unidad_dibujo, incluir_ejes)`.
Usa `incluir_ejes=false` si los ejes ya están dibujados en la copia.
Si el conector se detiene por una medida que falta o un tipo con dos medidas,
**transmite el mensaje tal cual** y pide la corrección al ingeniero.
Resultado: zapatas en `E-ZAP-<tipo>`, etiquetas en `E-ZAP-TXT`, y el
«CUADRO DE ZAPATAS» (TABLE de AutoCAD) en `E-CUADROS` a la derecha de la grilla.
Comprobación clave: cantidad por tipo en el plano = columna Cantidad del
cuadro = filas de la tabla de entrada.

## Tarea 5 · Cuadro de cantidades del plano

1. Columnas por tipo: `contar_objetos(capas=["E-COL-*"], tipos=["POLILINEA"])`
   (si el cliente dibuja columnas como bloques, `agrupar_por="bloque"`).
2. Avisa de objetos parecidos en capas fuera del estándar (por ejemplo
   «COLUMNAS-VIEJAS»): `contar_objetos(agrupar_por="capa")` y señala lo raro.
   No los sumes sin preguntar.
3. Vigas por sección: `medir_lineas(capas=["E-VIGA-*"], unidad_dibujo=...)`.
   Si hay polilíneas cerradas en capas de vigas, avisa.
4. Presenta la tabla (Tipo · Cantidad / Sección · Objetos · Longitud m) con
   `guardar_csv=true`. Si el usuario quiere el cuadro dentro del plano:
   `guardar_copia` si hace falta, y `crear_tabla` con permiso.
5. Cómo comprobarlo: sumar a mano dos tipos (QSELECT por capa → Propiedades
   muestra la longitud total de las polilíneas seleccionadas, o LIST);
   la diferencia debe ser ≤ 1 cm.
