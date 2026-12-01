# DISEÑO · Página «Copiloto Design Modeling Academy»

Documento de landing-craft (paso 1). Las decisiones marcadas **[propia]** las
tomé yo con lo que había en el pedido; Dayana puede cambiarlas.

## Las 3 P

- **Dolor** (en palabras del ingeniero): «Me paso la tarde cambiando capas,
  llenando rótulos y contando columnas para el cuadro. Y al final igual se me
  escapa una.»
- **Persona:** ingeniero civil o estructural, o técnico BIM, en Ecuador y
  LATAM, que entrega planos de cimentación, losas, columnas y vigas en AutoCAD
  y/o modela en Revit. Usa Windows y AutoCAD/Revit completos. Ya oyó de
  «IA que dibuja» y desconfía.
- **Promesa:** «La IA dibuja y revisa. El plano lo firmas tú.»

## La frase que el visitante tiene que creer al final

«Me ahorra el trabajo repetitivo y me obliga a comprobar lo que hace, así que
puedo firmar tranquilo.»

## Acción única

Escribir por WhatsApp a ventas. Etiqueta del botón en toda la página:
**«Quiero el Copiloto»** → `https://wa.me/593984372010?text=…`
La opción gratis (conector de guías) es otra intención y va como enlace de
texto secundario: «Pedir el conector gratis». **[propia]**

## Recorrido y curva

| Tramo | Sensación | Qué la provoca |
|---|---|---|
| 1 Hero | Reconocimiento | La promesa en dos líneas y el CTA. Fondo navy. |
| 2 Las tareas | Curiosidad | 8 tareas concretas en lista partida AutoCAD / Revit (no tarjetas). Fondo claro. |
| 3 Silencio | Calma | Una frase corta sobre cómo trabaja: copia, aprobación, comprobación. |
| 4 **Pico** | Incomodidad → confianza | «La IA contó 1.880 muros. Revit dio 1.859.» Tipografía enorme sobre navy, el dato real del workshop del 17-nov-2026, y la regla que sale de ahí. |
| 5 Lo que necesitas / lo que no hace | Claridad | Requisitos y límites, dichos sin adornos, antes del precio. |
| 6 Precio | Decisión | USD 147,50 con la sesión de 1 h con el Ing. Gabriel Pantoja; la alternativa gratis abajo, más pequeña. |
| 7 Preguntas y cierre | Calma | FAQ en `<details>` y un cierre que resuelve con la promesa y el botón. |

**Es la página donde** te enseñan que la IA se equivocó por 21 muros antes de
venderte la IA.

## Sistema visual

- Paleta DMA fija: `#003e5c` (azul), `#001e30` (navy), naranja `#ca7520` solo
  decorativo/grande; botones y texto pequeño sobre claro `#a7611b` (4,81:1);
  sobre navy `#e8a04a` (7,78:1).
- Overpass (titulares, UI) + Nunito (cuerpo).
- Un solo radio de esquina: 6 px.
- Sin imágenes en este borrador: el pico es tipográfico. **No** se fabrican
  capturas de AutoCAD ni terminales con divs.

## Reglas duras de esta página

- Ninguna cifra que no sea real: solo 1.880/1.859/21 (workshop 17-nov-2026,
  ver guía 07 del conector) y el precio.
- No prometer soporte ni garantía que no estén decididos (ver README §1).
- «Qué no hace» visible antes del precio.
- Sin raya larga en el copy, sin eyebrow en cada sección, sin tarjetas iguales.

## Qué cambia en móvil

- El hero baja a 2,1 rem y el subtítulo a una columna.
- La lista AutoCAD / Revit pasa de dos columnas a una, AutoCAD primero.
- El pico: los dos números se apilan; la diferencia (21) queda debajo.
- El precio y la opción gratis se apilan; el botón ocupa el ancho.

## Imágenes pendientes (reales, de la prueba de Gabriel)

| Archivo | Formato | Sección |
|---|---|---|
| `copiloto-autocad-cimentacion.webp` | 16:10, captura real de la tarea 4 | Tramo 2 |
| `copiloto-revit-auditoria.webp` | 16:10, captura real de la tarea 6 | Tramo 2 |
| `gabriel-sesion.webp` | 4:5, Gabriel en una sesión real | Tramo 6 |

Hasta tenerlas, la página va sin imágenes.
