---
id: conexiones-viga-columna
titulo: Uniones viga-columna en acero: cuáles pasan momento y cómo se modelan
bloque: calculo
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Seis formas de unir una viga de acero a una columna; tres solo pasan cortante (articuladas) y tres pasan momento (rígidas). Si el modelo dice una y el taller fabrica otra, tu análisis ya no es tu estructura.
etiquetas: conexiones, uniones, acero, viga-columna, articulada, rígida, momento, cortante, AISC 360-16, AISC 358-16, placa de extremo, WUF-W, plano de taller
recurso: Las 5 verificaciones en acero, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form
---

# Uniones viga-columna en acero

## Cuándo usarla

- Vas a definir las liberaciones de las vigas en el modelo.
- Revisas planos de taller contra el modelo.
- El fabricante propone cambiar una unión «porque es más fácil».

## Las seis

| # | Unión | Pasa | En el modelo |
|---|---|---|---|
| 1 | Placa de cortante | cortante | articulada |
| 2 | Ángulos dobles al alma | cortante | articulada |
| 3 | Asiento | cortante | articulada |
| 4 | Placa de extremo extendida | cortante + momento | rígida |
| 5 | Placas de ala empernadas | cortante + momento | rígida |
| 6 | Alas y alma soldadas a la columna | cortante + momento | rígida |

## Método paso a paso

1. **Decide el sistema antes de modelar:** qué pórticos resisten momento y cuáles solo cargas de gravedad.
2. **Modela cada unión con la hipótesis de la que se va a construir:** articulada (1-3) o rígida (4-6). Si es semirrígida, el modelo necesita su rigidez rotacional real.
3. **Escribe la hipótesis en el plano** (tipo de unión por eje o por tipo de viga), para que el taller no tenga que adivinar.
4. **Revisa el plano de taller contra el modelo,** unión por unión.
5. **Si el taller propone otra unión,** se vuelve al modelo antes de aceptarla.

## Qué revisar antes de entregar

- [ ] Cada viga con la liberación que corresponde a su unión real.
- [ ] El tipo de unión está indicado en el plano.
- [ ] Las uniones a momento corresponden a un tipo precalificado o tienen su diseño.
- [ ] El plano de taller fue comparado con el modelo.

## Errores frecuentes

- Dejar el *default* del programa (empotrado) y construir ángulos al alma: el momento se va al centro del vano y las derivas salen mayores.
- Modelar articulado y soldar alas completas «para que quede firme»: el pórtico atrae más sismo del calculado.

## Fuentes y qué falta confirmar

- Conexiones simples y a momento: AISC 360-16, Capítulo B (clasificación por momento-rotación) y Capítulo J.
- 1, 2 y 3 como conexiones simples de cortante: AISC Steel Construction Manual, 15.ª ed., Parte 10.
- 4, 5 y 6 como conexiones a momento precalificadas: ANSI/AISC 358-16, cap. 6 (placa de extremo extendida), cap. 7 (placas de ala empernadas, BFP) y cap. 8 (alas soldadas sin refuerzo y alma soldada, WUF-W). Capítulos comprobados en la tabla de conexiones de AISC 358.
- 🔶 **Para Gabriel:** el número de apartado AISC 360-16 §B3.4 (4a «Simple Connections», 4b «Moment Connections») se citó de memoria.

## El cálculo lo firmas tú

Tu agente puede cruzar el modelo con el plano de taller contigo; la clasificación y el diseño de cada unión los firma el responsable estructural.

**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Las uniones se trabajan en el Módulo 3 de la [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).
