---
id: dynamo-automatizar-revit
titulo: Automatizar Revit con Dynamo y Python sin romper el modelo
bloque: bim-ia
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Qué automatizar primero (lo que solo lee), cómo instalar un script de Python en Dynamo, el simulacro antes de escribir y la compatibilidad IronPython 2 / CPython 3.
etiquetas: Dynamo, Python, Revit API, automatización, advertencias, duplicados, vistas sin hoja, renombrar vistas, parámetros en lote, IronPython, CPython
recurso: Pack starter de Dynamo, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-script-dynamo-form
---

# Automatizar Revit con Dynamo y Python sin romper el modelo

## Cuándo usarla

- Haces a mano una tarea que se repite (renombrar vistas, llenar un parámetro, revisar advertencias).
- Le vas a pedir al agente que te escriba o te explique un script.

**Automatizar no es saber programar. Es saber qué tarea tuya se repite.**

## Método paso a paso

1. **Empieza por lo que solo lee.** No toca el modelo y se puede correr en un archivo vivo:
   - Auditoría de advertencias a CSV (texto, gravedad e IDs).
   - Elementos idénticos en el mismo sitio (devuelve IDs; no borra: tú eliges cuál conservar).
   - Vistas que no están en ninguna hoja (excluye plantillas, tablas y navegadores).
2. **Después, lo que escribe, siempre con simulacro:** renombrar vistas en lote, rellenar un parámetro en lote. El simulacro recorre el mismo camino que la ejecución real y te dice cuántos elementos no tienen el parámetro o lo tienen de solo lectura.
3. **Instalar un script:** Revit → **Manage → Dynamo** → nuevo archivo → nodo **Python Script** → pega el código → conecta las entradas IN[0], IN[1]… (un *Code Block* sirve para textos y valores) → Dynamo en **Manual** → **Run**.
4. **Guarda el proyecto antes** de correr cualquier script que escriba.
5. **Compatibilidad:** escribe el código para que corra en IronPython 2 y en CPython 3 (Revit 2023 en adelante). Ejemplo: `u'%s' % x` en vez de `unicode(x)`, que no existe en Python 3.
6. **Si el agente te escribe un script,** pídele que cite la clase o el método de la Revit API que usa y compruébalo en la documentación oficial antes de correrlo.

## Qué revisar antes de correrlo en producción

- [ ] Probado primero en una **copia** del proyecto.
- [ ] Si escribe: simulacro leído y coincide con lo esperado.
- [ ] Dynamo en Manual, no en Automatic.
- [ ] El CSV abre bien en Excel (UTF-8 con BOM para que salgan los acentos).
- [ ] Las llamadas a la API existen en tu versión.

## Errores frecuentes

- Correr un script que escribe con Dynamo en Automatic.
- Confiar en un script que «funcionó» sin entender qué hace.
- Usar `unicode()` y que el nodo reviente en Revit 2023+.
- Dejar entradas IN[…] sin conectar (el nodo sale en rojo con el mensaje y la línea).

## Fuentes y qué falta confirmar

Pack starter de Dynamo / Python de Design Modeling Academy. Sintaxis de los cinco scripts validada; las llamadas `Document.GetWarnings()`, `FailureMessage.GetDescriptionText()` / `GetFailingElements()` / `GetSeverity()`, `View.GetPlacementOnSheetStatus()` y `Parameter.StorageType` verificadas contra la documentación oficial de la Revit API. 🔶 Pendiente del pack: correr los cinco scripts dentro de Revit (lo dice su guía de montaje).

## El plano lo firmas tú

Los scripts se entregan tal cual, para aprender y adaptar. No sustituyen el criterio de quien firma el proyecto.

**De Design Modeling Academy:** [Pack starter de Dynamo con los 5 scripts comentados, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-script-dynamo-form).
