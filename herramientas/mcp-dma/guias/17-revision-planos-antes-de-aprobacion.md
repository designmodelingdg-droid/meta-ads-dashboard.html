---
id: revision-planos-antes-de-aprobacion
titulo: Revisar los planos estructurales antes de entregar o enviar a aprobación
bloque: planos
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Una pasada de revisión en el orden que encuentra más errores con menos tiempo: coherencia del juego, cada lámina, cruce con la memoria, salud del modelo y control de revisiones.
etiquetas: revisión de planos, aprobación, municipio, control de calidad, cajetín, revisiones, escalas, cotas, anotaciones huérfanas, coherencia, entrega
recurso: Curso Desarrollo de Planos Estructurales con Metodología BIM | https://designmodelingacademy.com/es/curso/revit-planos
---

# Revisar los planos antes de entregar o enviar a aprobación

## Cuándo usarla

- Vas a mandar el juego de planos al cliente o a la entidad que aprueba.
- Te devolvieron planos con observaciones y quieres que no vuelva a pasar.
- Le vas a pedir a tu agente que lea el PDF del juego y te diga qué falta.

**Lo que hace el agente:** lee el texto de los planos y la memoria que tú le pasas (PDF o tablas exportadas) y te devuelve una lista de hallazgos con lámina y dato. **No abre tu Revit ni tu AutoCAD**, no mide en el dibujo ni corrige nada.

## Método paso a paso

1. **Pide los requisitos de quien aprueba.** Cada entidad tiene su lista de láminas, formatos y firmas. No supongas la del proyecto anterior.
2. **Coherencia del juego (tres búsquedas, un minuto):** el material, la norma y el tipo de suelo tienen que decir lo mismo en notas generales, láminas y memoria. Es la devolución más fácil de evitar.
3. **Lámina por lámina:**
   - Cajetín completo: número, contenido, revisión, fecha, responsable.
   - Escala declarada; si hay vistas a escalas distintas, la lámina lo dice.
   - Cada elemento identificado (zapata Z-1, columna C-2…) y presente en su cuadro.
   - Cotas a ejes y niveles; ninguna cota o etiqueta huérfana.
4. **Cruce con la memoria:** secciones, armados, cimentación, materiales y límites (guía `plano-memoria-revision-cruzada`).
5. **Salud del modelo, si los planos salen de Revit:** cuadro de advertencias revisado (duplicados, anotaciones huérfanas), niveles sin duplicar, vistas trabajadas que sí están en una hoja (guía `ia-conectada-a-revit` y `dynamo-automatizar-revit`).
6. **Control de revisiones:** cada cambio desde la última emisión con su nube y su entrada en la tabla de revisiones del cajetín.
7. **Emite** un PDF con el juego completo en el orden del índice y guarda la versión emitida.

## Qué revisar antes de entregar

- [ ] Requisitos de la entidad que aprueba, cumplidos uno por uno.
- [ ] Material, norma y suelo iguales en todo el juego y en la memoria.
- [ ] Cajetín, escala e identificación en cada lámina.
- [ ] Sin cotas ni etiquetas huérfanas.
- [ ] Plano y memoria cruzados sin diferencias abiertas.
- [ ] Tabla de revisiones al día.
- [ ] La firma y el registro profesional en las láminas que lo exigen.

## Errores frecuentes

- Revisar solo «a ojo» lámina por lámina: los errores caros están entre láminas, y entre plano y memoria.
- Emitir sin actualizar la tabla de revisiones: nadie sabe qué cambió.
- Corregir el plano y no la memoria (o al revés).
- Mandar el juego del proyecto anterior con nombres cambiados.

## Fuentes y qué falta confirmar

- Workshop «Estrategias para aprobar tus planos estructurales» de Design Modeling Academy (temario, 21-may-2024).
- Guía de memoria de cálculo (devolución 6: el documento se contradice; las tres búsquedas).
- Guía Revit + IA (anotaciones huérfanas, duplicados) y ayuda oficial de Revit 2027 sobre tablas de revisiones en el cajetín (help.autodesk.com, consultada el 1-dic-2026).
- 🔶 **Para Gabriel:** las «recomendaciones finales» del workshop están en una presentación de imágenes que no se pudo leer como texto; conviene que las dicte para sumarlas a esta guía en la versión 1.1.

## El plano lo firmas tú

Tu agente te ayuda a encontrar lo que falta antes de que lo encuentre el revisor. La revisión final y la firma son tuyas.

**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos) y la [plantilla de memoria de cálculo, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).
