---
id: acero-5-verificaciones
titulo: Las 5 verificaciones en acero que el programa no hace por ti
bloque: recursos
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Pandeo local, pandeo lateral-torsional, derivas y P-Δ, coherencia de conexiones y placa base: qué revisar en cada una, con la tabla o el capítulo de AISC 360-16 y NEC-SE-DS.
etiquetas: acero, AISC 360-16, pandeo local, pandeo lateral, Lb, Cb, deriva, P-Delta, conexiones, placa base, anclajes, NEC-SE-DS
recurso: Las 5 verificaciones en acero, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form
---

# Las 5 verificaciones en acero que el programa no hace por ti

## Cuándo usarla

- El perfil «pasa» en el programa y vas a darlo por bueno.
- Vas a cerrar una nave o un pórtico de acero y entregar memoria.
- Te preguntan por qué una estructura que cumple resistencia se mueve o cuesta el doble.

Las cinco son la misma pregunta hecha de cinco formas: **¿lo que supuse en el modelo es lo que se va a construir?** El modelo siempre devuelve un número, aunque la hipótesis sea falsa.

## Método paso a paso

### 1 · Pandeo local
Clasifica **ala y alma por separado** y quédate con la peor. λ ≤ λp compacta · λp < λ ≤ λr no compacta · λ > λr esbelta.
Ala de perfil I en flexión: λp = 0,38·√(E/Fy) y λr = 1,00·√(E/Fy). Con E = 200 000 MPa: A36 (Fy 250) → λp ≈ 10,7 y λr ≈ 28,3; A572 Gr.50 (Fy 345) → λp ≈ 9,1 y λr ≈ 24,1.
*Fuente:* AISC 360-16, Tablas B4.1a (compresión) y B4.1b (flexión).

### 2 · Pandeo lateral-torsional
Compara la longitud no arriostrada Lb con Lp y Lr: Lb ≤ Lp no gobierna; entre Lp y Lr la capacidad baja linealmente; Lb > Lr pandeo elástico, y la caída es fuerte. Usa el Cb real del diagrama: Cb = 1,0 siempre es conservador y a veces caro.
*Fuente:* AISC 360-16, Capítulo F, sección F2 (perfiles I de alma compacta, eje fuerte).

### 3 · Derivas y P-Δ
Deriva máxima inelástica ΔM, como fracción de la altura de piso: **0,02** para hormigón armado, estructuras metálicas y de madera; **0,01** para mampostería.
Si el análisis es de primer orden, hay que amplificar: si las derivas están cerca del límite, P-Δ te saca de él.
*Fuente:* NEC-SE-DS, limitación de derivas de piso.

### 4 · Coherencia entre el modelo y la conexión real
- ¿Modelaste empotrado? El detalle tiene que transmitir el momento **y** tener la rigidez para sostener el supuesto.
- ¿Modelaste articulado? El detalle no puede desarrollar momento. Soldar alas «para que quede firme» cambia la estructura.
- ¿Semirrígida? El modelo necesita la rigidez rotacional real, y esa no es un *default*.
*Fuente:* AISC 360-16, Capítulo B (clasificación de conexiones por momento-rotación) y Capítulo J (diseño del detalle). Ver también la guía `conexiones-viga-columna`.

### 5 · Placa base y anclajes
Coherencia con el modelo (base empotrada en el modelo = placa y pernos que toman ese momento), aplastamiento del hormigón bajo la placa, flexión de la placa en los voladizos, anclajes a tracción, cortante y su interacción, y los modos de falla del hormigón (arrancamiento del cono), no solo la resistencia del perno.
*Fuente:* AISC Design Guide 1, *Base Plate and Anchor Rod Design*, y el capítulo de anclajes al hormigón del ACI 318.

## Qué revisar antes de entregar

- [ ] Clasificación de ala y alma con el Fy del acero que se compra, no con el del catálogo.
- [ ] Dónde está arriostrada el ala en compresión **en obra**, dibujado.
- [ ] Derivas en las dos direcciones contra el límite de la NEC (o de tu norma), con segundo orden.
- [ ] Cada conexión del plano de taller coincide con la hipótesis del modelo.
- [ ] Placa base y anclajes calculados para lo que el modelo supone en la base.

## Errores frecuentes

- «Es laminado, entonces es compacto»: el mismo perfil puede ser compacto en A36 y no compacto en A572.
- Mirar las derivas al final, cuando ya no hay margen para cambiar el sistema. En acero rara vez manda la resistencia: manda la rigidez.
- Dejar la conexión como el *default* del programa.
- Copiar la placa base de otro proyecto.

## Fuentes y qué falta confirmar

Guía «Las 5 verificaciones en acero que no puedes saltarte» de Design Modeling Academy, verificada el 25-ago-2026 contra AISC 360-16 y NEC-SE-DS. La edición AISC 360-16 es la que fija el temario de la Especialización (Módulo 1: «combinaciones de carga según normas AISC 360-16 / ASCE 7-16»). Nada pendiente.

## El cálculo lo firmas tú

Guía educativa y de predimensionamiento. Tu agente puede revisar contigo; no sustituye el criterio ni la responsabilidad de quien firma. Toda verificación se hace con la norma vigente de tu proyecto.

**De Design Modeling Academy:** [Las 5 verificaciones y el verificador de eficiencia en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Dónde se trabaja cada una: [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).
