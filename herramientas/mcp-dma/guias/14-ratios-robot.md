---
id: ratios-robot
titulo: Ratios mayores que 1 en Robot: revisa el modelo antes de subir el perfil
bloque: calculo
version: 1.0.0
fecha: 2026-12-01
estado: validada
resumen: Antes de cambiar la sección por un ratio de 1,4 en Robot Structural Analysis, revisa apoyos, longitudes de pandeo y cargas. Si al corregir el modelo los ratios bajan, el perfil estaba bien.
etiquetas: Robot Structural Analysis, ratio, eficiencia, diseño de acero, longitud de pandeo, pandeo lateral, apoyos, liberaciones, viento, Code Parameters
recurso: Las 5 verificaciones en acero, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form
---

# Ratios mayores que 1 en Robot: el modelo antes que el perfil

## Cuándo usarla

- La verificación de acero en Robot Structural Analysis te da ratios de eficiencia de 1,2, 1,4 o más.
- Tu primer impulso es subir todos los perfiles.

**Caso real de un alumno de Design Modeling Academy:** una nave con ratios de 1,4 en las columnas. El problema no era la sección.

## Método paso a paso

1. **Apoyos y liberaciones.** ¿El apoyo del modelo (empotrado o articulado) es el que se va a construir? ¿Las liberaciones de barra coinciden con las conexiones reales? Un apoyo mal definido cambia los momentos de toda la columna.
2. **Longitudes de pandeo.** En Robot: **Design → Steel Members Design → Options → Code Parameters**. Crea una etiqueta y define la longitud de cálculo en Buckling (y axis) y Buckling (z axis), con coeficiente o con el esquema de pandeo; para barras continuas con arriostres intermedios, la opción de arriostramiento interno. Un error típico que documenta Autodesk: coeficiente 1 en una columna que, por su vinculación, pide 2.
3. **Pandeo lateral.** Que la verificación esté activada en los parámetros de norma de la barra y que su longitud considere los arriostres reales. Robot avisa «program has not performed lateral buckling verification» cuando no la hace.
4. **Cargas y combinaciones.** Que el viento haya entrado con la dirección y el signo correctos, y que las combinaciones sean las de tu norma (ver `combinaciones-de-carga`).
5. **Vuelve a correr la verificación.** Si los ratios bajan, el perfil estaba bien. Si no bajan, ahí sí: sección.

## Qué revisar antes de entregar

- [ ] Apoyos y liberaciones iguales a lo que se construye.
- [ ] Cada grupo de barras con su etiqueta de Code Parameters y longitudes de pandeo coherentes.
- [ ] Pandeo lateral verificado (sin el aviso de no verificación).
- [ ] Viento y combinaciones revisados.
- [ ] Recién entonces, el cambio de sección.

## Errores frecuentes

- Subir el perfil primero: encarece y esconde el error del modelo.
- Dejar como longitud de pandeo la longitud total de la barra cuando hay arriostres intermedios.
- Copiar la misma etiqueta de parámetros a todas las barras.

## Fuentes y qué falta confirmar

- Método: reel de Gabriel Pantoja para Design Modeling Academy (diciembre de 2026).
- Autodesk, artículos de soporte de Robot Structural Analysis: «Too large efficiency ratio and incorrect section reported for steel member verification», «How to define buckling length for steel member», «Different buckling analysis results… (coeficientes de pandeo)» y «Program has not performed lateral buckling verification», consultados el 1-dic-2026. Los nombres de menú están en inglés: en español pueden cambiar.

## El cálculo lo firmas tú

Tu agente puede ordenar la revisión y leer contigo los resultados; la decisión sobre el modelo y la sección es de quien firma.

**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Trabajar esto con un instructor: [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).
