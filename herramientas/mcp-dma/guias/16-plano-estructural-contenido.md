---
id: plano-estructural-contenido
titulo: Qué lleva un juego de planos estructurales
bloque: planos
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Las láminas y los datos que un juego de planos estructurales tiene que traer para que se pueda construir y aprobar: notas generales, cimentación, columnas, losas, vigas, detalles, cuadros y planillas.
etiquetas: planos estructurales, láminas, notas generales, cimentación, columnas, vigas, losas, detalles, cuadros, planilla de acero, escalas, cajetín
recurso: Curso Desarrollo de Planos Estructurales con Metodología BIM | https://designmodelingacademy.com/es/curso/revit-planos
---

# Qué lleva un juego de planos estructurales

## Cuándo usarla

- Vas a armar el índice de láminas de un proyecto.
- Quieres que tu agente revise si a tu juego de planos le falta algo antes de enviarlo.
- Pasas de calcular a documentar.

Un modelo solo vale si produce planos que se puedan construir. Y un plano se aprueba cuando quien lo revisa encuentra cada dato sin llamarte.

## Método paso a paso: lo que tiene que estar

1. **Notas generales y especificaciones.** Normas con su nombre y versión (como en la memoria); materiales con su resistencia (f'c, fy y acero estructural si lo hay); capacidad admisible del suelo y profundidad de desplante del estudio de suelos, con su autor; recubrimientos (75 mm para concreto vaciado contra el suelo, ACI 318-19 Tabla 20.5.1.3.1); cargas de uso consideradas. 🔶 Longitudes de desarrollo y traslapes, ganchos estándar y tolerancias: se ponen según tu norma (Gabriel confirma qué se cita).
2. **Cimentación.** Planta con ejes y cotas, cada zapata identificada, y su detalle: dimensiones en planta, altura, desplante y acero en las dos direcciones. Muros de contención y cimentaciones profundas si las hay.
3. **Columnas.** Sección y armado por tipo (longitudinal y transversal), por tramos de nivel.
4. **Losas.** Planta por nivel con espesor, tipo de losa, acero y aberturas.
5. **Vigas.** Elevaciones o despieces con acero superior, inferior y estribos, por eje o por tipo.
6. **Escaleras y elementos especiales.** Con su armado.
7. **Detalles constructivos.** Nudos, anclajes, cambios de sección, uniones de acero (con el tipo que supuso el modelo; ver `conexiones-viga-columna`).
8. **Tablas de cantidades y especificaciones técnicas,** y la **planilla de acero** (ver `planilla-de-acero`).
9. **Vistas suficientes:** plantas, alzados y cortes, e isométricos donde ayuden a entender.
10. **Cada lámina con escala declarada y cajetín** (proyecto, contenido de la lámina, número, revisión y fecha, responsable y firma).

## Qué revisar antes de entregar

- [ ] El índice de láminas cubre todos los elementos del modelo.
- [ ] Cada elemento del plano tiene su identificación y aparece en el cuadro o planilla que le toca.
- [ ] Las notas generales dicen norma, materiales, suelo y recubrimientos.
- [ ] Las escalas están declaradas y se pueden imprimir así.
- [ ] Lo que dice el plano coincide con la memoria (ver `plano-memoria-revision-cruzada`).

## Errores frecuentes

- Notas generales copiadas de otro proyecto (otra norma, otro f'c, otro suelo).
- Detalles «tipo» que no corresponden a ninguna pieza del proyecto.
- Uniones de acero sin tipo indicado: el taller decide por ti.
- Láminas con vistas a escalas distintas sin decirlo.

## Fuentes y qué falta confirmar

- Temario del workshop «Estrategias para aprobar tus planos estructurales» de Design Modeling Academy (21-may-2024, Gabriel Pantoja): detalles constructivos; tablas de cantidades y especificaciones técnicas; vistas en planta, alzados e isométricos; hojas y escalas para impresión; recomendaciones finales.
- Temario y ficha del curso «Desarrollo de Planos Estructurales con Metodología BIM» (Revit): cimentaciones superficiales y profundas, muros de contención, armado de columnas, vigas y elementos de volumen, escaleras, planillas de acero y generación de planos, conexiones.
- Guía de memoria de cálculo (normas con versión, materiales, estudio de suelos con autor).
- 🔶 **Para Gabriel:** la presentación del workshop de 2024 está en Drive como PDF de imágenes y no se pudo leer como texto; esta lista sale de su temario. Que Gabriel confirme el orden de láminas que recomienda y qué datos exige la entidad que aprueba en Ecuador, que **no está** en el material de Design Modeling Academy y cambia por municipio.

## El plano lo firmas tú

Tu agente puede armar el índice y señalar lo que falta; lo que va en cada lámina y su firma son responsabilidad del profesional.

**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos).
