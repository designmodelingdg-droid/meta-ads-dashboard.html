---
id: planos-desde-revit
titulo: Del modelo de Revit al plano: láminas, vistas, tablas y emisión
bloque: planos
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Cómo salen los planos estructurales del modelo en Revit: vistas en láminas, escalas, tablas de planificación y de armado, tabla de revisiones en el cajetín y exportación a PDF por conjuntos.
etiquetas: Revit, láminas, sheets, vistas, viewport, escala, cajetín, title block, revisiones, tablas de planificación, schedules, cómputo de materiales, armadura, PDF, documentación estructural
recurso: Curso Desarrollo de Planos Estructurales con Metodología BIM | https://designmodelingacademy.com/es/curso/revit-planos
---

# Del modelo de Revit al plano

## Cuándo usarla

- Vas a documentar en Revit un proyecto que ya modelaste.
- Te sale una vista en una sola lámina y la necesitas en otra.
- Quieres que las tablas y la tabla de revisiones se actualicen solas.

Los nombres de menú van en inglés, como en la ayuda de Autodesk; en tu idioma y versión pueden variar.

## Método paso a paso

1. **Una lámina (sheet) por plano del juego.** Cada lámina lleva su cajetín (title block) y se lista en el Project Browser, en *Sheets (all)*.
2. **Coloca las vistas:** arrastra la vista desde el Project Browser a la lámina, o **View → Sheet Composition → Place View**. Se pueden colocar plantas, alzados, cortes, vistas 3D, detalles y vistas de dibujo.
   - **Cada vista va en una sola lámina.** Si la necesitas en dos, duplica la vista.
   - Leyendas y tablas sí pueden ir en varias láminas.
   - Con *Align Views on a Sheet* y *Snap to Sheet* alineas las vistas entre láminas.
3. **Escalas.** Si una lámina tiene vistas a escalas distintas, su parámetro *Scale* muestra «As indicated»; el cajetín tiene el parámetro de tipo *Scale Override (Multiple Values)* para otro texto.
4. **Tipos de viewport** para que todas las vistas tengan el mismo título y línea.
5. **Tablas que salen del modelo:**
   - Tablas de planificación por categoría (columnas, vigas, zapatas) para los cuadros.
   - **Material Takeoff** (View → Create → Schedules → Material Takeoff) para volúmenes de concreto. Ojo: Autodesk advierte que puede haber pequeñas diferencias de volumen con barridos o ciertas uniones.
   - **Tabla de armadura (rebar schedule) con detalles de doblado:** agrega el campo *Bending Detail* y coloca la tabla en una lámina para ver el dibujo de cada barra.
   - Plantillas de vista de tablas para que todas salgan iguales.
6. **Revisiones.** El cajetín lleva una tabla de revisiones; registra cada emisión en *Sheet Issues/Revisions*, dibuja nubes de revisión en las vistas que cambiaron y la tabla de la lámina se llena sola.
7. **Emitir.** **File → Export → PDF**, con un conjunto de vistas/láminas guardado (por ejemplo, «Juego para aprobación»), el orden de impresión y una regla de nombres con número y nombre de lámina. Puedes combinar todo en un archivo o uno por lámina.

## Qué revisar antes de entregar

- [ ] Todas las vistas trabajadas están en alguna lámina (las que no, son olvido o sobran; ver `dynamo-automatizar-revit`).
- [ ] Escalas correctas y declaradas.
- [ ] Tablas filtradas bien (fases, duplicados) y contrastadas con un conteo manual de un tramo.
- [ ] Tabla de revisiones al día.
- [ ] El conjunto de exportación incluye todas las láminas del índice, en orden.

## Errores frecuentes

- Querer poner la misma vista en dos láminas en vez de duplicarla.
- Sacar volúmenes del Material Takeoff sin revisar casos con barridos o uniones.
- Emitir sin nubes ni registro de revisión.
- Cuadros que cuentan duplicados (ver `revit-errores-con-ia`, error 6).

## Fuentes y qué falta confirmar

Ayuda oficial de Revit 2027 (help.autodesk.com), consultada el 1-dic-2026: «About Sheets», «Add Views to a Sheet», «About Revision Schedules on Sheets», «Add a Revision Schedule to a Title Block», «Create a Material Takeoff Schedule», «Material Takeoff Schedules», «Place a Rebar Schedule with Bending Details», «About Schedule View Templates», «Work with View/Sheet Sets for Export» y «Print to PDF». Temario del curso «Desarrollo de Planos Estructurales con Metodología BIM» (planillas de acero y generación de planos). Nada pendiente.

## El plano lo firmas tú

Revit dibuja lo que modelaste. Que eso sea lo que se debe construir lo decide y lo firma el profesional.

**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos).
