---
id: revit-origenes-y-vinculos
titulo: Los 3 orígenes de Revit: por qué el vínculo aparece a kilómetros y cómo acordarlo
bloque: bim-ia
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Origen interno, punto base del proyecto y punto de reconocimiento; las opciones de posicionamiento al vincular; y el acuerdo de coordenadas que se toma antes de modelar.
etiquetas: Revit, origen interno, punto base, punto de reconocimiento, coordenadas compartidas, vínculos, federación, posicionamiento
recurso: Test de Nivel BIM, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form
---

# Los 3 orígenes de Revit

## Cuándo usarla

- Vinculaste el modelo de estructura y apareció lejos del de arquitectura.
- Vas a empezar un proyecto con varias disciplinas.
- Vas a exportar a Navisworks (ver `coordinacion-navisworks`).

## Lo que hay que saber

1. **Origen interno.** Nunca se mueve. La geometría del modelo debe quedar dentro de un radio de 16 km de él.
2. **Punto base del proyecto.** Tu referencia local: una esquina, un cruce de ejes.
3. **Punto de reconocimiento.** Las coordenadas reales del terreno.

Al crear un modelo, el punto base y el de reconocimiento nacen sobre el origen interno. Los tres se muestran en **Visibilidad/Gráficos → Emplazamiento**.

## Método paso a paso

1. **Antes de modelar, acuerda por escrito** (en el BEP) qué disciplina es la anfitriona y cómo se comparten las coordenadas.
2. **Al vincular**, Revit pide la posición: *Auto - Origin to Origin*, *Auto - Project Base Point to Project Base Point* (solo al vincular Revit) o *Auto - By Shared Coordinates*.
3. **Si eliges coordenadas compartidas y los modelos no las comparten,** Revit coloca el vínculo **centro a centro**. Esa es la causa típica del «apareció a kilómetros».
4. **Con varios vínculos,** coordina una posición compartida con todo el equipo; no muevas el vínculo a ojo.
5. **Comprueba** con un elemento común (una rejilla, una columna) que los modelos coinciden en planta y en cota.

Los nombres de las opciones en español cambian con el idioma y la versión: léelos en tu pantalla.

## Qué revisar antes de entregar

- [ ] Toda la geometría a menos de 16 km del origen interno.
- [ ] El BEP dice quién publica las coordenadas y cómo se vincula.
- [ ] La prueba del elemento común da coincidencia en planta y cota.
- [ ] Nadie movió un vínculo «para que cuadre» sin dejarlo anotado.

## Errores frecuentes

- Que cada disciplina use un origen distinto.
- Arreglarlo moviendo el vínculo a ojo: se descuadra de nuevo al recargar o al exportar.
- Exportar NWC con opciones de coordenadas distintas por disciplina.

## Fuentes y qué falta confirmar

Ayuda oficial de Revit (help.autodesk.com), comprobada el 26-nov-2026: «About the Internal Origin» (Revit 2027), «Positioning for Imports and Links» y «Display Coordinate Origin Points». Nada pendiente.

## El plano lo firmas tú

Tu agente te ayuda a ordenar el acuerdo y la revisión; la decisión de coordenadas del proyecto la toma el equipo y la firma quien responde por el modelo.

**De Design Modeling Academy:** [Test de Nivel BIM, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form), para ver si ya estás listo para coordinar disciplinas.
