---
id: ia-conectada-a-revit
titulo: IA conectada a Revit: revisar el modelo (niveles, cantidades) sin entregar un número sin comprobar
bloque: bim-ia
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Qué conexión usar para preguntarle al modelo, qué preguntas sirven para revisar antes de entregar (niveles duplicados, conteos, cantidades) y por qué cada número se comprueba en Revit.
etiquetas: Revit, MCP, IA, Claude, ChatGPT, pyRevit, NonicaTab, Autodesk Assistant, Revit 2027, niveles duplicados, cantidades, metrado, revisión de modelo
recurso: Guía Revit + IA, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form
---

# IA conectada a Revit: revisar el modelo sin entregar un número sin comprobar

## Cuándo usarla

- Quieres preguntarle cosas al modelo («cuántos muros», «qué niveles hay») sin exportar a Excel.
- Vas a revisar un modelo antes de entregarlo o de sacar cantidades.
- Alguien te dijo que «la IA de Revit modela sola» y quieres saber qué es verdad.

## Primero, lo que es verdad hoy (comprobado)

- **Hasta Revit 2026 no hay funciones de IA dentro de Revit.** Lo dice Autodesk en su artículo de soporte «What are Revit AI-driven features in Revit?».
- **Autodesk Assistant** está en **Revit 2027**. Sin el *Tech Preview* activado solo da instrucciones manuales; con el Tech Preview (Settings del panel → Technology Preview) puede consultar el modelo y ejecutar tareas.
- **Revit Public MCP Server**, Technical Preview para **Revit 2027**: conecta un cliente de IA como Claude Desktop o Cursor para consultar el modelo, buscar elementos, leer parámetros, generar informes, exportar vistas y navegar a elementos. Corre en tu equipo; lo que devuelve sí pasa al cliente de IA que configures.
- **NonicaTab FREE** (Autodesk App Store) trae un *AI Connector* MCP de lectura y análisis, con compatibilidad declarada de Revit 2020 a 2027.
- En el workshop en vivo de Design Modeling Academy del 17-nov-2026 se mostró **ChatGPT + pyRevit + un servidor MCP de código abierto** en Revit 2026, y **Claude de escritorio + NonicaTab** en Revit 2025. Las dos conexiones eran **de lectura: consultan, no modelan.** Si le pides que modele y no hace nada, no está mal instalado.

## Método paso a paso

1. **Elige la conexión por lo que necesitas,** no por la moda: preguntar al modelo (lectura) o automatizar tareas (Autodesk Assistant en 2027, o Dynamo; ver `dynamo-automatizar-revit`).
2. **Trabaja sobre una copia** del modelo y tapa los datos del cliente.
3. **Haz preguntas de revisión, concretas y verificables:**
   - «Lista todos los niveles con su nombre y elevación, ordenados por elevación, y marca los que estén a la misma altura.»
   - «Cuenta los elementos por categoría: muros, puertas, columnas, vigas, losas.»
   - «Lista los tipos de [categoría] y cuántos ejemplares tiene cada uno.»
   - «¿Hay vistas que no estén en ninguna hoja?»
4. **Anota la respuesta y compruébala en Revit,** con un filtro o un cuadro de planificación.
5. **Decide tú.** Que haya tres niveles a la misma cota puede ser un error o algo intencional: eso se mira en el modelo.

### Lo que pasó en vivo (17-nov-2026)
- La IA respondió **1.880 muros y 75 puertas** en segundos. El filtro de Revit dio **1.859 muros** y 75 puertas. Las puertas coincidieron; los muros, no: 21 de diferencia que no se notan en una conversación y sí en un metrado.
- En el resumen del modelo avisó de **3 niveles a la misma altura (8,70 m).** Útil como alerta; la decisión fue humana.

## Qué revisar antes de entregar

- [ ] Cada número que sale de la IA y va a una tabla está comprobado con un filtro o un cuadro de Revit.
- [ ] Los niveles duplicados o con cota repetida están resueltos o justificados.
- [ ] Los duplicados («identical instances») están limpios antes de sacar cantidades.
- [ ] Sabes con qué versión de Revit y qué conexión obtuviste cada dato.

## Errores frecuentes

- Pasar el número de la IA directo al metrado.
- Esperar que una conexión de lectura modele.
- Prometer funciones de IA «de Revit» en versiones que no las tienen.
- Pegar rutas y nombres del cliente en un servicio externo.

## Fuentes y qué falta confirmar

- Workshop «IA conectada a Revit», 17-nov-2026 (clips de 1.880/1.859 muros y de los niveles a 8,70 m).
- Autodesk: «What are Revit AI-driven features in Revit?» (verificado el 11-ago-2026); «Autodesk Assistant provides manual instructions instead of performing model operations in Revit 2027» y «Revit Public MCP Server (Tech Preview)», help.autodesk.com, Revit 2027 (consultados el 1-dic-2026).
- NonicaTab FREE: ficha del Autodesk App Store, comprobada el 26-nov-2026.
- Las funciones en *Tech Preview* cambian rápido: confirma en tu versión.

## El plano lo firmas tú

La IA lee el modelo. El número que se entrega lo decide quien firma.

**De Design Modeling Academy:** [Guía Revit + IA, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form) y el artículo [La IA de Revit, paso a paso](https://funnel.dgdesignmodeling.com/post/ia-en-revit-paso-a-paso-como-activarla). El uso de IA dentro de la metodología BIM es un bloque entero del [Máster Internacional BIM + IA](https://designmodelingacademy.com).
