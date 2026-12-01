---
name: dma-autocad-revision
description: Revisión de planos en AutoCAD con el estándar de Design Modeling Academy. Auditoría de capas (fuera del estándar, vacías, objetos en capa 0) y revisión de rótulos de cada lámina (atributos vacíos, números repetidos, escala del rótulo distinta de la ventana). Úsala cuando el usuario diga «revisa las capas», «audita el plano», «qué hay en capa 0», «revisa los rótulos», «revisa los cajetines», «las escalas de las láminas». Solo lectura, no cambia el dibujo.
---

# Revisión de planos en AutoCAD (tareas 1 y 2)

Conector: `dma-autocad`. Todo lo de esta skill es **lectura**: no pide copia
ni permiso de escritura, y no cambia el dibujo.

## Antes de empezar

1. `estado`. Si AutoCAD no está abierto, dilo y para. Si hay más de un dibujo
   abierto, **pregunta en cuál trabajar** y pásalo en `documento`.
2. Pregunta qué estándar de capas usar si el usuario tiene uno propio (un CSV
   en `datos\` con columnas `patron;descripcion;color;sistema`). Si no, usa
   `plantillas\estandar-capas-dma.csv` y dilo.

## Tarea 1 · Auditoría de capas

1. `auditar_capas` (con `estandar` si el usuario dio el suyo).
2. Entrega, en este orden y sin adornos:
   - Capas fuera del estándar (lista).
   - Capas vacías (lista). Aclara que «vacía» es sin objetos en Modelo ni en
     presentaciones; puede estar usada dentro de bloques.
   - Objetos en capa 0, por espacio y por tipo.
   - La ruta del informe CSV en `informes\`.
3. Cierra con **cómo comprobarlo** (el campo `como_comprobar`): por ejemplo,
   «QSELECT → Tipo de objeto: Múltiple → Propiedad: Capa → = 0, en Modelo».
4. No ofrezcas «arreglarlo» moviendo objetos de capa: la v1 del Copiloto no
   mueve objetos. Si el usuario quiere corregir, lo hace él con LAYMRG o
   Propiedades; tú le das la lista.

## Tarea 2 · Revisión de rótulos

1. Pregunta el nombre del bloque de rótulo si no es obvio. Si no lo sabe,
   llama a `leer_rotulos` sin `bloques`: detecta bloques con atributos tipo
   LAMINA, TITULO, ESCALA, FECHA, REVISION, PROYECTISTA.
2. Si los nombres de atributos del cliente son otros (p. ej. «NUM_PLANO»),
   pásalos en `campos`.
3. Unidades: por defecto el modelo está en metros y el papel en mm
   (`mm_por_unidad = 1000`). Si el modelo está en cm usa 10; en mm, 1.
   Pregunta si dudas: una unidad mal puesta da escalas falsas.
4. Entrega una tabla corta por presentación: rótulo, campos vacíos, escala del
   rótulo vs. escala de la ventana, observaciones. Marca solo lo que está mal.
5. **Nunca inventes** el valor de un campo vacío ni «corrijas» la escala.
6. Cómo comprobarlo: abrir cada presentación, doble clic en el rótulo
   (EATTEDIT), seleccionar la ventana y mirar «Escala estándar» en Propiedades.

## Si algo no cuadra

- Una presentación sin ventanas o con la ventana general solamente puede salir
  con escala 1:1000 o sin escala: dilo como «revisar a mano», no como error.
- Si el conector dice «AutoCAD está ocupado», pide al usuario Esc en AutoCAD.
