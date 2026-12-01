---
id: memoria-de-calculo
titulo: Memoria de cálculo que pasa la revisión
bloque: recursos
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Las 12 secciones de una memoria estructural en su orden real y los 6 motivos por los que la devuelven, ninguno de cálculo.
etiquetas: memoria de cálculo, revisión, NEC-SE-DS, cortante basal, análisis modal, derivas, combinaciones, normas, aprobación
recurso: Plantilla de memoria de cálculo verificable, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form
---

# Memoria de cálculo que pasa la revisión

## Cuándo usarla

- Vas a armar o revisar la memoria de un proyecto estructural antes de enviarla.
- Te la devolvieron «con el cálculo bien».
- Le vas a pedir al agente que arme el índice o que lea tu borrador buscando huecos.

La idea que ordena todo: **escribe la memoria para alguien que quiere reproducir tu resultado y no tiene cómo preguntarte.** Si llega a tu número con lo que está en el papel, está completa.

## Método paso a paso: las 12 secciones, en orden

1. **Objetivo y alcance.** Qué se calcula, con qué software y versión, de qué estudios externos parte (el de suelos, con su autor) y qué no se calcula.
2. **Proceso de cálculo.** Ubicación → amenaza sísmica → uso → coeficiente de importancia → sistema adoptado. Cada eslabón con su referencia («según la Tabla 6 de la NEC-SE-DS», no «según la norma»).
3. **Análisis y diseño estructural.** Método, programa y la tabla miembro–sección: es la que permite comparar el modelo con los planos sin abrir el archivo.
4. **Marco teórico.** Una norma por fila, con nombre completo, versión y año.
5. **Parámetros asumidos.** Materiales con su resistencia y la norma o el ensayo que la respalda; secciones por tipo de elemento.
6. **Análisis de cargas.** Muertas, vivas y sísmicas (zona, Z, tipo de suelo, Fa, Fd, Fs, To, Tc y R con su justificación de irregularidades). Cada carga con su origen.
7. **Cálculo del cortante basal.** Tabla completa de coeficientes y el cortante resultante. En Ecuador el revisor la busca por su nombre. Ojo con la fila del tipo de estructura: de ella dependen Ct y α.
8. **Análisis modal.** Períodos de los primeros modos y participación de masas acumulada.
9. **Combinaciones de carga.** Todas, con su referencia, y cuál fue crítica y en qué dirección. Si las generó el software, dilo.
10. **Verificación de secciones y resultados.** Elemento por elemento, del más crítico: solicitación, resistencia y ratio, cerrando con una instrucción («todas las vigas en Y: 30×40 con 4 Ø16»).
11. **Limitación de daños.** Derivas de piso en ambas direcciones, elásticas e inelásticas, contra el límite. Es el nombre que usa la NEC.
12. **Conclusiones.** Cumplimiento con sus condiciones («cumple bajo las hipótesis de la sección 6 y con los materiales de la sección 5») y la firma con el registro profesional.

## Qué revisar antes de entregar: las 6 devoluciones

1. **El resultado no se puede reproducir.** Cada número rastreable hasta una carga, una combinación y un criterio. Mal: «Mu = 42,5 t·m. Cumple». Bien: «42,5 t·m de la combinación 1,2D+1,6L (sección 9, comb. 3); resistencia 51,0 t·m; ratio 0,83».
2. **Norma sin versión, o mezclada.** «NEC-SE-DS, versión 2015», no «la normativa vigente». Si mezclaste ediciones, decláralo.
3. **Hipótesis listadas, no justificadas.** «Sobrecarga 200 kg/m²» está incompleto; con la categoría de uso y el artículo, está completo.
4. **El modelo no corresponde a los planos.** Toda simplificación vale si está declarada.
5. **Faltan los estados límite de servicio.** Deflexión, deriva y vibración, no solo resistencia.
6. **El documento se contradice.** Busca el material, el software y el tipo de suelo: tienen que decir lo mismo de la portada a las conclusiones. Son tres búsquedas y un minuto.

## Errores frecuentes

- Esconder el cortante basal dentro de «resultados».
- Copiar las hipótesis del proyecto anterior: es la sección que revela si la memoria se escribió o se recicló.
- Dejar frases del proyecto viejo (un hormigón armado que en las conclusiones habla de «perfiles de acero»).

## Fuentes y qué falta confirmar

Guía «La memoria de cálculo que se sostiene ante revisión» de Design Modeling Academy (publicada, con plantilla Word y hoja de resumen). Es una guía de estructura documental: no transcribe cifras normativas a propósito. Nada pendiente.

## El cálculo lo firmas tú

Tu agente puede armar el índice, revisar coherencia y señalar huecos. Los valores, criterios y verificaciones son tuyos, y la norma la decide tu proyecto.

**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).
