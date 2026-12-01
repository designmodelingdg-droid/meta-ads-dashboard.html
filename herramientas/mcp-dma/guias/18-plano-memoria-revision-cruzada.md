---
id: plano-memoria-revision-cruzada
titulo: Revisión cruzada plano ↔ memoria de cálculo
bloque: planos
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: La tabla de datos que tienen que decir lo mismo en el plano y en la memoria, y cómo pedirle al agente que la llene con tus dos documentos.
etiquetas: plano, memoria de cálculo, revisión cruzada, coherencia, secciones, armado, materiales, cimentación, normas, aprobación
recurso: Plantilla de memoria de cálculo verificable, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form
---

# Revisión cruzada plano ↔ memoria de cálculo

## Cuándo usarla

- Antes de enviar plano y memoria juntos.
- Después de un cambio de arquitectura: es cuando uno de los dos se queda atrás.
- Cuando el revisor dice «el modelo no corresponde a los planos».

## Método paso a paso

1. **Pásale al agente los dos documentos** (PDF con texto, o las tablas exportadas del modelo). Sin datos del cliente que no hagan falta.
2. **Pídele que llene esta tabla,** una fila por dato, con lo que dice cada documento y dónde lo dice:

| Dato | En la memoria | En el plano |
|---|---|---|
| Norma y versión | §4 Marco teórico | Notas generales |
| f'c, fy, tipo de acero | §5 Parámetros | Notas generales |
| Suelo: capacidad admisible, desplante, autor del estudio | §1 y §6 | Notas y lámina de cimentación |
| Secciones por elemento | §3 tabla miembro–sección | Cuadros de columnas, vigas, losas |
| Armado de cada tipo | §10 conclusión accionable | Despieces, cuadros, planilla |
| Dimensiones de cada zapata | §10 | Detalle de cimentación |
| Cargas de uso | §6 | Notas generales |
| Límites de deflexión y deriva | §11 | (si se declaran) notas |
| Tipo de unión de acero (articulada o rígida) | §3 / modelo | Detalles y plano de taller |
| Software y versión | §1 | — |

3. **Marca cada fila:** igual · distinto · falta en uno de los dos.
4. **Resuelve las diferencias en el origen** (el modelo o el cálculo), no solo en el documento que salta a la vista. Después actualiza los dos.
5. **Repite las tres búsquedas** (material, software, tipo de suelo) en ambos documentos.

## Qué revisar antes de entregar

- [ ] Ninguna fila en «distinto» o «falta».
- [ ] Cada simplificación del modelo está declarada en la memoria.
- [ ] La cuantía de las columnas del plano cumple el máximo de la norma de revisión (ver `cuantias-aci-nec`).
- [ ] Las dimensiones de las zapatas del plano son las calculadas (ver `zapata-aislada`).

## Errores frecuentes

- Cambiar una sección en el modelo y en el plano, y no en la tabla miembro–sección de la memoria.
- Memoria con un tipo de suelo y lámina de cimentación con otro.
- Uniones dibujadas rígidas con un modelo articulado.

## Fuentes y qué falta confirmar

Construida sobre la guía «La memoria de cálculo que se sostiene ante revisión» de Design Modeling Academy (las 12 secciones y las devoluciones 4 y 6) y las guías de zapata, cuantías y conexiones de este conector. No introduce valores normativos nuevos.

## El plano lo firmas tú

Tu agente compara y marca diferencias; cuál de los dos documentos tiene razón lo decides tú, en el modelo y en el cálculo.

**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).
