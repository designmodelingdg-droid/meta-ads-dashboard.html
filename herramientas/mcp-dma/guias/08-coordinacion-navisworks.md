---
id: coordinacion-navisworks
titulo: Coordinación BIM en Navisworks: del NWC a la reunión sin una lista infinita de choques
bloque: bim-ia
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Las 7 fases de un ciclo de coordinación con Clash Detective, la tabla de tipos y tolerancias de arranque por par de disciplinas y los 4 errores que convierten la detección en ruido.
etiquetas: Navisworks, coordinación, clash detection, Clash Detective, interferencias, NWC, NWF, BEP, tolerancias, search sets, reunión de coordinación
recurso: Máster Internacional BIM + IA (módulo de coordinación) | https://designmodelingacademy.com
---

# Coordinación BIM en Navisworks: del NWC a la reunión

## Cuándo usarla

- Vas a montar o revisar un ciclo de detección de choques.
- Un test te devolvió miles de resultados y nadie sabe por dónde empezar.
- Preparas la reunión de coordinación.

**Un choque que no tiene ID, vista, responsable y estado no existe para el proyecto.**

## Método paso a paso: las 7 fases

**A · Antes de federar.** BEP (o acuerdo escrito) con origen compartido, unidades, nomenclatura de archivos, frecuencia de entrega y responsable por disciplina. Niveles y rejillas iguales en nombre y cota. Todas las disciplinas exportan el NWC con **la misma opción de coordenadas** (Shared o Project Internal), desde una vista 3D dedicada, con IDs y parámetros activados.

**B · Al federar.** El NWF abre todos los NWC desde ruta fija. Prueba de origen: un elemento común en dos disciplinas coincide en planta y cota. Unidades primero, después alineación. Ninguna transformación «para que cuadre» sin documentar. *Search sets* por disciplina y sistema (no selection sets estáticos), exportados a XML. Nada oculto que deba coordinarse: lo oculto no entra al test. Se trabaja en NWF; el NWD es instantánea.

**C · Configurar los tests.** Uno por par de disciplinas, con nombre («EST vs HVAC · Hard»), selecciones A y B desde los search sets, reglas de ignorar activas (Items in Same File; Items with Coincident Snap Points en MEP; Insulation Thickness en Clearance), lo que no se cruza decidido por escrito, un test de Duplicates por modelo y la configuración exportada a XML.

| Par | Tipo | Tolerancia de arranque |
|---|---|---|
| Estructura vs MEP | Hard | 0 – 10 mm |
| Estructura vs Arquitectura | Hard | 10 mm |
| MEP vs MEP | Hard | 10 – 25 mm |
| Tuberías o ductos con aislamiento vs cualquiera | Clearance | el espesor real del aislamiento |
| Ductos y equipos vs estructura y cielo | Clearance | el acceso que exija el BEP |
| Cada modelo contra sí mismo | Duplicates | 0 |

Las tolerancias son **valores de arranque, no de norma**: manda el BEP.

**D · Triage.** Agrupa por causa (un ducto que cruza doce vigas es un problema, no doce). Clasifica: **crítico** (toca estructura, obliga a rediseñar un sistema o impide instalar/mantener), **importante** (desvío local, altura libre), **ignorable** (menor que la tolerancia de obra, ajuste en obra, geometría de modelado). Falsos positivos: **Approved con motivo escrito, nunca borrados.**

**E · Documentar.** Cada choque: ID de Navisworks, nombre que describe el problema, viewpoint, disciplina responsable, estado, fecha de detección y compromiso. Estados de Navisworks: New → Active → Reviewed → Approved o Resolved. Informe en HTML (Tabular), XML o As Viewpoints; BCF no es nativo de Navisworks. Sale 24 h antes de la reunión.

**F · La reunión.** 60–90 min: compromisos anteriores, críticos nuevos, importantes, decisiones. Modelo en vivo. Alguien con poder de decisión por disciplina. Acta el mismo día con el ID de cada choque.

**G · Cierre de ciclo.** Reemplazar NWC en la ruta fija, repetir la prueba de origen, **Update All** con los mismos tests, leer estados y regresiones, anotar métricas por par **antes** de Compact.

## Qué revisar antes de entregar el informe

- [ ] Todos los NWC con la misma opción de coordenadas y la prueba de origen hecha.
- [ ] Ningún test «todo contra todo».
- [ ] Cada choque del informe con ID, viewpoint, responsable, estado y fecha.
- [ ] Los descartados están Approved con motivo, no borrados.
- [ ] Métricas del ciclo anotadas antes de compactar.

## Errores frecuentes

1. **«Todo contra todo»:** 4.312 resultados que nadie lee.
2. **Tolerancia cero en todos los pares:** el informe se llena de solapes de enlucido.
3. **Borrar en vez de aprobar:** vuelve como New cada ciclo.
4. **Coordinar por capturas de pantalla:** sin ID ni estado, se discute tres veces.

## Fuentes y qué falta confirmar

Checklist de coordinación BIM en Navisworks de Design Modeling Academy, comprobado contra la documentación oficial de Navisworks Manage 2026 y 2027 (help.autodesk.com): tipos de test, estados, reglas, sets, lector de Revit e informes. Nada pendiente.

## El plano lo firmas tú

Este ciclo organiza la coordinación; no sustituye el criterio de quien coordina o firma, ni el BEP acordado con el cliente.

**De Design Modeling Academy:** montar la coordinación para un equipo entero —BEP, roles, CDE y el 4D-5D que sale después— es el bloque de coordinación del [Máster Internacional BIM + IA](https://designmodelingacademy.com). Más recursos gratis en [el hub de recursos](https://funnel.dgdesignmodeling.com/recursos).
