---
id: combinaciones-de-carga
titulo: Combinaciones de carga: 1,4 y 1,7 o 1,2 y 1,6, pero nunca mezcladas
bloque: calculo
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Cada norma trae su pareja de factores de carga y de reducción. Cómo elegir la de tu proyecto, declararla en la memoria y comprobar que el programa usa la misma.
etiquetas: combinaciones de carga, factores de mayoración, factor de reducción, phi, E.060, NEC-SE-CG, ACI 318-19, cortante, memoria
recurso: Plantilla de memoria de cálculo verificable, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form
---

# Combinaciones de carga: nunca mezcladas

## Cuándo usarla

- Vas a configurar las combinaciones en el programa o a revisar las que generó.
- La portada de tu memoria dice una norma y no estás seguro de que los factores sean de esa.
- Te devolvieron la memoria «con el cálculo bien».

## Lo que dice cada norma (para la combinación básica de carga muerta y viva)

| Norma | Factores de carga | φ en cortante |
|---|---|---|
| E.060 Concreto Armado (Perú) | U = 1,4 CM + 1,7 CV (art. 9.2.1) | 0,85 (art. 9.3.2.3) |
| ACI 318-19 | U = 1,4D (ec. 5.3.1a) y U = 1,2D + 1,6L + 0,5(Lr o S o R) (ec. 5.3.1b), Tabla 5.3.1 | 0,75 (Tabla 21.2.1) |
| NEC-SE-CG (Ecuador), sección 3.4.3 | combinación 2: 1,2 D + 1,6 L + 0,5 máx[Lr; S; R] 🔶 | se diseña con los φ del capítulo de hormigón que aplique 🔶 |

El ACI usó 1,4 y 1,7 hasta la edición de 1999. ACI 318-02 bajó los factores a 1,2 y 1,6 **y bajó también el φ de cortante** de 0,85 a 0,75. Los factores anteriores quedaron en un apéndice que se eliminó en ACI 318-14.

**Cada combinación viene con su factor de reducción.** Si mayoras con 1,2 y 1,6 y reduces el cortante con 0,85, te das un 13 % de resistencia a cortante que no existe (0,85 / 0,75 = 1,133).

## Método paso a paso

1. **Fija la norma de diseño y la norma con la que te revisan.** Si son distintas, decláralo.
2. **Toma el juego completo de esa norma:** factores de carga **y** factores φ.
3. **Revisa la configuración del programa.** Muchos generan combinaciones automáticas según la norma seleccionada: comprueba cuál está seleccionada y qué combinaciones creó.
4. **Revisa las hojas propias.** Una hoja heredada puede traer 1,4/1,7 con φ = 0,85 (como la hoja clásica de zapatas) y estar bien para la E.060, pero no para ACI 318-19 o NEC.
5. **Declara en la memoria** todas las combinaciones con su referencia, cuál resultó crítica y en qué dirección, y si las generó el software.

## Qué revisar antes de entregar

- [ ] La norma de la portada es la de los factores de carga y la de los φ.
- [ ] Ninguna hoja auxiliar usa otra pareja de factores.
- [ ] La memoria dice qué combinación gobernó cada elemento.
- [ ] Si las combinaciones las generó el programa, alguien las revisó.

## Errores frecuentes

- Mezclar 1,2/1,6 con φ = 0,85.
- Copiar una hoja de otro país sin mirar los factores.
- Citar «la norma» sin edición: los factores cambiaron entre ediciones.

## Fuentes y qué falta confirmar

- E.060: arts. 9.2.1 y 9.3.2.3 leídos el 26-nov-2026 en la propuesta de Norma E.060 de 2019 publicada por el CIP. 🔶 Gabriel lo cruza con la E.060 vigente del RNE.
- ACI 318-19: Tabla 5.3.1 y Tabla 21.2.1. Cambio histórico de ACI 318-02 comprobado en fuentes secundarias el 26-nov-2026.
- 🔶 **Para Gabriel:** NEC-SE-CG §3.4.3: título y número comprobados en el índice, pero el PDF oficial no abrió (habitatyvivienda.gob.ec devolvió error); los factores van de memoria y hay que confirmarlos con el PDF. Las combinaciones con sismo y viento (NEC-SE-DS, ASCE 7) **no están** en el material validado de Design Modeling Academy y por eso esta guía no las lista.

## El cálculo lo firmas tú

Tu agente puede revisar que la norma, los factores y los φ sean coherentes; la elección de norma y la verificación final son tuyas.

**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form): cada número dice de dónde sale, con su norma, artículo y combinación.
