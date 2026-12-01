// ARCHIVO GENERADO por scripts/construir-guias.mjs a partir de ./guias/*.md.
// No se edita a mano: se cambia la guía y se vuelve a correr `npm run guias`.
export default [
 {
  "id": "zapata-aislada",
  "titulo": "Zapata aislada: dimensionar y verificar antes de dibujar",
  "bloque": "recursos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Del estudio de suelos a las dimensiones de una zapata aislada, con el cortante, el punzonamiento y la flexión que hay que revisar, y el error de copiarla del proyecto anterior.",
  "etiquetas": [
   "zapata",
   "cimentación",
   "punzonamiento",
   "cortante",
   "estudio de suelos",
   "excentricidad",
   "ACI 318"
  ],
  "recurso": {
   "nombre": "Calculadora de Zapatas gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-calculadora-zapatas-form"
  },
  "archivo": "01-zapata-aislada.md",
  "contenido": "# Zapata aislada: dimensionar y verificar antes de dibujar\n\n## Cuándo usarla\n\n- Vas a predimensionar una zapata aislada bajo una columna.\n- Te pasaron una zapata «que siempre ha funcionado» y la quieres reutilizar.\n- La columna baja carga **y momento**, y la hoja solo revisa P/A.\n\n## Qué le pides al usuario antes de empezar\n\n1. Del estudio de suelos: capacidad admisible **a la profundidad de desplante que se va a usar**, asentamiento esperado y diferencial admisible, nivel freático y la recomendación de tipo de cimentación.\n2. Cargas de servicio de la columna: muerta (PD) y viva (PV), y el momento si lo hay.\n3. Columna (lados a y b), posición (interior, de borde o de esquina), f'c, fy, peso específico del suelo y del concreto, altura de relleno y sobrecarga de piso.\n4. **La norma con la que se diseña y con la que se revisa el proyecto.** Cambia los factores de carga y de reducción (ver la guía `combinaciones-de-carga`).\n\n## Método paso a paso\n\nEs el flujo de la hoja «Z-1 · Diseño de zapata aislada» de los cursos de Design Modeling Academy, el mismo que usa la Calculadora de Zapatas. Unidades: t, m, kg/cm².\n\n1. **Esfuerzo neto del suelo.** γm = (γs + γc)/2. σn = σt·10 − γm·hf − S/C/1000 (t/m²; σt en kg/cm², S/C en kg/m²).\n2. **Área en planta con cargas de servicio.** Az = (PD + PV)/σn.\n3. **Lados.** T = √Az + (a − b)/2 y S = √Az − (a − b)/2, redondeados hacia arriba a 5 cm. Así los volados quedan iguales en las dos direcciones.\n4. **Si hay momento, no basta con P/A.** e = M/P. Si e ≤ L/6: q = P/(B·L)·(1 ± 6e/L). Si e > L/6, la zapata deja de apoyar completa: q máx = 4P/[3B(L − 2e)] y la longitud apoyada es 3(L/2 − e) (Braja M. Das, *Fundamentos de ingeniería de cimentaciones*, cimentaciones cargadas excéntricamente).\n   - Ejemplo comprobado: zapata de 1,80 × 1,80 m con 40 t. Sin momento: 1,23 kg/cm². Con 12 t·m (e = 0,30 m = L/6): 2,47 kg/cm² en un borde y cero en el otro. Con 18 t·m (e = 0,45 m): apoyo de 1,35 m y 3,29 kg/cm².\n5. **Reacción neta última.** Wnu = Pu/(T·S). La hoja del curso usa Pu = 1,4·PD + 1,7·PV. 🔶 Esos factores son los de la E.060 (Perú) y del ACI anterior a 2002; con ACI 318-19 o NEC se usa 1,2D + 1,6L con otro φ. **Usa la pareja de tu norma, completa.**\n6. **Peralte efectivo.** d = h − 0,075 m: 75 mm de recubrimiento para concreto vaciado contra el suelo (ACI 318-19, Tabla 20.5.1.3.1). El peralte efectivo del acero inferior no baja de 150 mm (ACI 318-19 §13.3.1.2).\n7. **Cortante en una dirección, a d de la cara de la columna,** en las dos direcciones. Volado Lv = (T − a)/2. Vu = Wnu·S·(Lv − d) ≤ φVc = φ·0,53·√f'c·S·d.\n8. **Punzonamiento, en un perímetro a d/2 de la columna** (ACI 318-19 §22.6.4.1). m = a + d, n = b + d, bo = 2(m + n). Vu = Pu − Wnu·m·n. φVc = el menor de: φ·0,27·(2 + 4/β)·√f'c·bo·d · φ·1,06·√f'c·bo·d · φ·0,27·(2 + αs·d/bo)·√f'c·bo·d, con β = a/b y αs = 40 interior, 30 de borde, 20 de esquina.\n9. **Flexión en la cara de la columna,** cada dirección. Mu = Wnu·ancho·Lv²/2. Acero requerido con la cuantía que sale de Mu, y nunca menos que el mínimo de retracción y temperatura.\n10. **Varillas.** N = As/Ab (mínimo 2); espaciamiento = (ancho − 2·recubrimiento − db)/(N − 1), redondeado hacia abajo a 2,5 cm.\n\n## Qué revisar antes de entregar\n\n- [ ] La capacidad admisible es la del estudio de **este** terreno y a **esta** profundidad.\n- [ ] Si la columna baja momento, la presión máxima y el área apoyada están calculadas con e = M/P.\n- [ ] Factores de carga y φ de la misma norma (y es la norma que dice la memoria).\n- [ ] Cortante revisado a d de la cara en **las dos** direcciones, y punzonamiento a d/2.\n- [ ] Flexión en la cara, con acero en las dos direcciones y su espaciamiento real.\n- [ ] Recubrimiento de 75 mm y d ≥ 150 mm.\n- [ ] El asentamiento se revisó aparte (en arcilla puede ser lo que manda).\n- [ ] Las dimensiones del plano son las de la memoria (ver `plano-memoria-revision-cruzada`).\n\n## Errores frecuentes\n\n- **Copiar la zapata del proyecto anterior.** La misma columna de 40 t pide 1,45 m de lado con 2,0 kg/cm², 1,65 m con 1,5 y 2,00 m con 1,0. Copiar la de 1,45 m a un suelo de 1,0 kg/cm² le pasa 1,9 kg/cm²: casi el doble, y en el plano se ve igual.\n- **Dimensionar solo con P/A** cuando la columna baja momento.\n- **Revisar el cortante en la cara** en vez de a d, o olvidar una de las dos direcciones.\n- **Mezclar factores**: mayorar con 1,2/1,6 y reducir con φ = 0,85.\n- **Creer que si «el suelo aguanta» ya está.** Resistencia y asentamiento son dos revisiones distintas.\n- **Cimentar sobre suelo orgánico.** No se cimenta sobre él.\n\n## Fuentes y qué falta confirmar\n\n- Método y fórmulas: `calculadora-zapatas/app.html` (réplica 1:1 de la hoja Z-1 del curso, verificada contra el Excel fuente).\n- Suelos y ejemplo de copiar la zapata: artículo «La misma zapata no se comporta igual en arcilla, arena, limo o grava» (blog de Design Modeling Academy, 5-dic-2026).\n- Excentricidad: Das, citado arriba; aritmética comprobada el 26-nov-2026.\n- 🔶 **Para Gabriel:** los números de artículo ACI 318-19 §13.2.7.1, §13.2.7.2 y §13.3.1.1 se citaron de memoria; §22.6.4.1 y la Tabla 20.5.1.3.1 sí se comprobaron. Confirmar también si el acero mínimo de la hoja (0,0018·b·d) se mantiene así o se lleva a 0,0018·Ag como dice ACI 318-19 §24.4.3.2, y cómo presentar los factores 1,4/1,7 de la hoja a quien diseña con ACI 318-19 o NEC.\n\n## El cálculo lo firmas tú\n\nEsta guía es educativa y de predimensionamiento. Tu agente puede armar el borrador y ayudarte a revisar; no sustituye el criterio ni la responsabilidad del profesional que firma. La norma que manda es la vigente en tu proyecto.\n\n**De Design Modeling Academy:** [Calculadora de Zapatas, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-calculadora-zapatas-form): con los datos de tu estudio de suelos te da dimensiones, cortante, punzonamiento y acero.\n"
 },
 {
  "id": "acero-5-verificaciones",
  "titulo": "Las 5 verificaciones en acero que el programa no hace por ti",
  "bloque": "recursos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Pandeo local, pandeo lateral-torsional, derivas y P-Δ, coherencia de conexiones y placa base: qué revisar en cada una, con la tabla o el capítulo de AISC 360-16 y NEC-SE-DS.",
  "etiquetas": [
   "acero",
   "AISC 360-16",
   "pandeo local",
   "pandeo lateral",
   "Lb",
   "Cb",
   "deriva",
   "P-Delta",
   "conexiones",
   "placa base",
   "anclajes",
   "NEC-SE-DS"
  ],
  "recurso": {
   "nombre": "Las 5 verificaciones en acero, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form"
  },
  "archivo": "02-acero-5-verificaciones.md",
  "contenido": "# Las 5 verificaciones en acero que el programa no hace por ti\n\n## Cuándo usarla\n\n- El perfil «pasa» en el programa y vas a darlo por bueno.\n- Vas a cerrar una nave o un pórtico de acero y entregar memoria.\n- Te preguntan por qué una estructura que cumple resistencia se mueve o cuesta el doble.\n\nLas cinco son la misma pregunta hecha de cinco formas: **¿lo que supuse en el modelo es lo que se va a construir?** El modelo siempre devuelve un número, aunque la hipótesis sea falsa.\n\n## Método paso a paso\n\n### 1 · Pandeo local\nClasifica **ala y alma por separado** y quédate con la peor. λ ≤ λp compacta · λp < λ ≤ λr no compacta · λ > λr esbelta.\nAla de perfil I en flexión: λp = 0,38·√(E/Fy) y λr = 1,00·√(E/Fy). Con E = 200 000 MPa: A36 (Fy 250) → λp ≈ 10,7 y λr ≈ 28,3; A572 Gr.50 (Fy 345) → λp ≈ 9,1 y λr ≈ 24,1.\n*Fuente:* AISC 360-16, Tablas B4.1a (compresión) y B4.1b (flexión).\n\n### 2 · Pandeo lateral-torsional\nCompara la longitud no arriostrada Lb con Lp y Lr: Lb ≤ Lp no gobierna; entre Lp y Lr la capacidad baja linealmente; Lb > Lr pandeo elástico, y la caída es fuerte. Usa el Cb real del diagrama: Cb = 1,0 siempre es conservador y a veces caro.\n*Fuente:* AISC 360-16, Capítulo F, sección F2 (perfiles I de alma compacta, eje fuerte).\n\n### 3 · Derivas y P-Δ\nDeriva máxima inelástica ΔM, como fracción de la altura de piso: **0,02** para hormigón armado, estructuras metálicas y de madera; **0,01** para mampostería.\nSi el análisis es de primer orden, hay que amplificar: si las derivas están cerca del límite, P-Δ te saca de él.\n*Fuente:* NEC-SE-DS, limitación de derivas de piso.\n\n### 4 · Coherencia entre el modelo y la conexión real\n- ¿Modelaste empotrado? El detalle tiene que transmitir el momento **y** tener la rigidez para sostener el supuesto.\n- ¿Modelaste articulado? El detalle no puede desarrollar momento. Soldar alas «para que quede firme» cambia la estructura.\n- ¿Semirrígida? El modelo necesita la rigidez rotacional real, y esa no es un *default*.\n*Fuente:* AISC 360-16, Capítulo B (clasificación de conexiones por momento-rotación) y Capítulo J (diseño del detalle). Ver también la guía `conexiones-viga-columna`.\n\n### 5 · Placa base y anclajes\nCoherencia con el modelo (base empotrada en el modelo = placa y pernos que toman ese momento), aplastamiento del hormigón bajo la placa, flexión de la placa en los voladizos, anclajes a tracción, cortante y su interacción, y los modos de falla del hormigón (arrancamiento del cono), no solo la resistencia del perno.\n*Fuente:* AISC Design Guide 1, *Base Plate and Anchor Rod Design*, y el capítulo de anclajes al hormigón del ACI 318.\n\n## Qué revisar antes de entregar\n\n- [ ] Clasificación de ala y alma con el Fy del acero que se compra, no con el del catálogo.\n- [ ] Dónde está arriostrada el ala en compresión **en obra**, dibujado.\n- [ ] Derivas en las dos direcciones contra el límite de la NEC (o de tu norma), con segundo orden.\n- [ ] Cada conexión del plano de taller coincide con la hipótesis del modelo.\n- [ ] Placa base y anclajes calculados para lo que el modelo supone en la base.\n\n## Errores frecuentes\n\n- «Es laminado, entonces es compacto»: el mismo perfil puede ser compacto en A36 y no compacto en A572.\n- Mirar las derivas al final, cuando ya no hay margen para cambiar el sistema. En acero rara vez manda la resistencia: manda la rigidez.\n- Dejar la conexión como el *default* del programa.\n- Copiar la placa base de otro proyecto.\n\n## Fuentes y qué falta confirmar\n\nGuía «Las 5 verificaciones en acero que no puedes saltarte» de Design Modeling Academy, verificada el 25-ago-2026 contra AISC 360-16 y NEC-SE-DS. La edición AISC 360-16 es la que fija el temario de la Especialización (Módulo 1: «combinaciones de carga según normas AISC 360-16 / ASCE 7-16»). Nada pendiente.\n\n## El cálculo lo firmas tú\n\nGuía educativa y de predimensionamiento. Tu agente puede revisar contigo; no sustituye el criterio ni la responsabilidad de quien firma. Toda verificación se hace con la norma vigente de tu proyecto.\n\n**De Design Modeling Academy:** [Las 5 verificaciones y el verificador de eficiencia en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Dónde se trabaja cada una: [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).\n"
 },
 {
  "id": "memoria-de-calculo",
  "titulo": "Memoria de cálculo que pasa la revisión",
  "bloque": "recursos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Las 12 secciones de una memoria estructural en su orden real y los 6 motivos por los que la devuelven, ninguno de cálculo.",
  "etiquetas": [
   "memoria de cálculo",
   "revisión",
   "NEC-SE-DS",
   "cortante basal",
   "análisis modal",
   "derivas",
   "combinaciones",
   "normas",
   "aprobación"
  ],
  "recurso": {
   "nombre": "Plantilla de memoria de cálculo verificable, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form"
  },
  "archivo": "03-memoria-de-calculo.md",
  "contenido": "# Memoria de cálculo que pasa la revisión\n\n## Cuándo usarla\n\n- Vas a armar o revisar la memoria de un proyecto estructural antes de enviarla.\n- Te la devolvieron «con el cálculo bien».\n- Le vas a pedir al agente que arme el índice o que lea tu borrador buscando huecos.\n\nLa idea que ordena todo: **escribe la memoria para alguien que quiere reproducir tu resultado y no tiene cómo preguntarte.** Si llega a tu número con lo que está en el papel, está completa.\n\n## Método paso a paso: las 12 secciones, en orden\n\n1. **Objetivo y alcance.** Qué se calcula, con qué software y versión, de qué estudios externos parte (el de suelos, con su autor) y qué no se calcula.\n2. **Proceso de cálculo.** Ubicación → amenaza sísmica → uso → coeficiente de importancia → sistema adoptado. Cada eslabón con su referencia («según la Tabla 6 de la NEC-SE-DS», no «según la norma»).\n3. **Análisis y diseño estructural.** Método, programa y la tabla miembro–sección: es la que permite comparar el modelo con los planos sin abrir el archivo.\n4. **Marco teórico.** Una norma por fila, con nombre completo, versión y año.\n5. **Parámetros asumidos.** Materiales con su resistencia y la norma o el ensayo que la respalda; secciones por tipo de elemento.\n6. **Análisis de cargas.** Muertas, vivas y sísmicas (zona, Z, tipo de suelo, Fa, Fd, Fs, To, Tc y R con su justificación de irregularidades). Cada carga con su origen.\n7. **Cálculo del cortante basal.** Tabla completa de coeficientes y el cortante resultante. En Ecuador el revisor la busca por su nombre. Ojo con la fila del tipo de estructura: de ella dependen Ct y α.\n8. **Análisis modal.** Períodos de los primeros modos y participación de masas acumulada.\n9. **Combinaciones de carga.** Todas, con su referencia, y cuál fue crítica y en qué dirección. Si las generó el software, dilo.\n10. **Verificación de secciones y resultados.** Elemento por elemento, del más crítico: solicitación, resistencia y ratio, cerrando con una instrucción («todas las vigas en Y: 30×40 con 4 Ø16»).\n11. **Limitación de daños.** Derivas de piso en ambas direcciones, elásticas e inelásticas, contra el límite. Es el nombre que usa la NEC.\n12. **Conclusiones.** Cumplimiento con sus condiciones («cumple bajo las hipótesis de la sección 6 y con los materiales de la sección 5») y la firma con el registro profesional.\n\n## Qué revisar antes de entregar: las 6 devoluciones\n\n1. **El resultado no se puede reproducir.** Cada número rastreable hasta una carga, una combinación y un criterio. Mal: «Mu = 42,5 t·m. Cumple». Bien: «42,5 t·m de la combinación 1,2D+1,6L (sección 9, comb. 3); resistencia 51,0 t·m; ratio 0,83».\n2. **Norma sin versión, o mezclada.** «NEC-SE-DS, versión 2015», no «la normativa vigente». Si mezclaste ediciones, decláralo.\n3. **Hipótesis listadas, no justificadas.** «Sobrecarga 200 kg/m²» está incompleto; con la categoría de uso y el artículo, está completo.\n4. **El modelo no corresponde a los planos.** Toda simplificación vale si está declarada.\n5. **Faltan los estados límite de servicio.** Deflexión, deriva y vibración, no solo resistencia.\n6. **El documento se contradice.** Busca el material, el software y el tipo de suelo: tienen que decir lo mismo de la portada a las conclusiones. Son tres búsquedas y un minuto.\n\n## Errores frecuentes\n\n- Esconder el cortante basal dentro de «resultados».\n- Copiar las hipótesis del proyecto anterior: es la sección que revela si la memoria se escribió o se recicló.\n- Dejar frases del proyecto viejo (un hormigón armado que en las conclusiones habla de «perfiles de acero»).\n\n## Fuentes y qué falta confirmar\n\nGuía «La memoria de cálculo que se sostiene ante revisión» de Design Modeling Academy (publicada, con plantilla Word y hoja de resumen). Es una guía de estructura documental: no transcribe cifras normativas a propósito. Nada pendiente.\n\n## El cálculo lo firmas tú\n\nTu agente puede armar el índice, revisar coherencia y señalar huecos. Los valores, criterios y verificaciones son tuyos, y la norma la decide tu proyecto.\n\n**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).\n"
 },
 {
  "id": "cotizar-honorarios",
  "titulo": "Cotizar honorarios de cálculo estructural sin regalar las revisiones",
  "bloque": "recursos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Tu tarifa mínima por hora, las horas por entregable, el precio piso y las tres frases que la propuesta tiene que decir para no trabajar gratis en la tercera revisión.",
  "etiquetas": [
   "honorarios",
   "cotización",
   "propuesta",
   "tarifa por hora",
   "m2",
   "entregables",
   "rondas de revisión",
   "cambios de arquitectura"
  ],
  "recurso": {
   "nombre": "Cotizador de honorarios, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-cotizador-honorarios-form"
  },
  "archivo": "04-cotizar-honorarios.md",
  "contenido": "# Cotizar honorarios de cálculo estructural sin regalar las revisiones\n\n## Cuándo usarla\n\n- Vas a mandar una propuesta de cálculo estructural.\n- Cotizas por m² y no sabes cuánto cobras de verdad por hora.\n- El cliente ya cambió la arquitectura y no sabes cómo cobrarlo.\n\n**Regla de esta guía:** todos los números salen del usuario. Tu agente no inventa precios de mercado ni tarifas «típicas». Si faltan datos, los pide.\n\n## Método paso a paso\n\n1. **Tarifa mínima por hora.**\n   horas facturables al mes = horas por semana × 52/12 × % facturable.\n   tarifa mínima = (lo que necesitas ganar al mes + costos fijos del mes) ÷ horas facturables al mes.\n2. **Área del proyecto.** Suma de niveles más sótanos.\n3. **Horas por entregable.** A cada uno: horas fijas (las que lleva aunque el proyecto sea chico) + horas por cada 100 m². Entregables típicos: modelo y análisis; diseño de elementos y cimentación; planos estructurales; memoria de cálculo; planilla de acero y cantidades si la entregas; coordinación con arquitectura e instalaciones.\n4. **Lo que casi siempre se olvida.** Rondas de revisión × horas por ronda, visitas de obra × horas por visita, y un % de contingencia.\n5. **Precio piso** = horas totales × tarifa mínima. **Tarifa real** = el precio que pensabas cobrar ÷ horas totales. Si la tarifa real queda por debajo de la mínima, el precio por m² está cubriendo un riesgo que no mediste.\n6. **Reparto por entregable,** proporcional a sus horas, para que la propuesta diga cuánto vale cada cosa.\n7. **Impuestos y retenciones** de tu país: confírmalos con tu contador.\n\n### Ejemplo con números (son de ejemplo; pon los tuyos)\nVivienda de 300 m² a 5 USD/m² = 1.500 USD. Estimaste 60 h: 25 USD/h. El cliente cambia la arquitectura dos veces, 25 h cada vez: 110 h por los mismos 1.500 USD = 13,6 USD/h. Tu hora bajó un 45 % sin tocar el precio por m².\n\n## Las tres frases de la propuesta\n\n- «El servicio incluye tres entregables: cálculo estructural, planos estructurales y memoria de cálculo.»\n- «Cada entregable incluye las rondas de revisión indicadas en esta propuesta. Las rondas adicionales se cotizan aparte.»\n- «Los cambios de arquitectura posteriores a la aprobación del diseño se cotizan por hora o por entregable antes de ejecutarlos.»\n\nY una sección corta de lo que **no** incluye: lo que no está escrito te lo piden gratis.\n\n## Qué revisar antes de entregar\n\n- [ ] ¿Sabes cuántas horas te toma, además de cuántos m² tiene?\n- [ ] ¿Dice cuántas rondas de revisión incluye cada entregable?\n- [ ] ¿Separa cálculo, planos y memoria?\n- [ ] ¿Tiene precio para un cambio de arquitectura después de aprobado?\n- [ ] ¿Dice qué no incluye?\n\n## Errores frecuentes\n\n- Cotizar solo por m²: mide el tamaño del edificio, no tus horas.\n- Un solo precio para todo: cualquier cambio parece pequeño.\n- Poner precio a los cambios a mitad del proyecto, con la entrega encima.\n- Confundir atender una observación sobre tu trabajo (incluido) con rehacer el cálculo porque cambió la arquitectura (trabajo nuevo).\n\n## Fuentes y qué falta confirmar\n\nNúcleo de cálculo del Cotizador de Honorarios de Design Modeling Academy (`cotizador-honorarios/app.html`) y artículo «Cómo cotizar honorarios de cálculo estructural en 2027 sin regalar las revisiones» (aprobado el 26-nov-2026). Las horas por entregable que trae el cotizador son de ejemplo, no un estándar de mercado. No fija honorarios mínimos de ningún colegio profesional ni reemplaza al contador.\n\n## El cálculo lo firmas tú\n\nTu agente arma el borrador de la propuesta con tus números; el precio y las condiciones los decides tú.\n\n**De Design Modeling Academy:** [Cotizador de honorarios, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-cotizador-honorarios-form): separa entregables, le pone precio a las revisiones y te dice cuánto cobras de verdad por hora.\n"
 },
 {
  "id": "nivel-bim",
  "titulo": "Test de nivel BIM: en qué rol estás y qué te falta",
  "bloque": "recursos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Las 20 competencias de los 4 roles BIM (Modelador, Coordinador, BIM Manager 4D-5D, Especialista BIM+IA), cómo se puntúan y cómo leer el resultado.",
  "etiquetas": [
   "nivel BIM",
   "autoevaluación",
   "modelador",
   "coordinador",
   "BIM manager",
   "4D",
   "5D",
   "IA",
   "ruta de formación",
   "competencias"
  ],
  "recurso": {
   "nombre": "Test de Nivel BIM, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form"
  },
  "archivo": "05-nivel-bim.md",
  "contenido": "# Test de nivel BIM: en qué rol estás y qué te falta\n\n## Cuándo usarla\n\n- Quieres saber si ya estás para coordinar disciplinas o todavía no.\n- Vas a elegir qué estudiar después.\n- Antes de conectar una IA a tu modelo: si no dominas el modelado con estándar, la IA solo acelera el desorden.\n\n## Método paso a paso\n\nTu agente te hace las 20 afirmaciones de una en una y anota tu respuesta con esta escala:\n**0** nunca lo he hecho · **1** lo he visto o entiendo la idea · **2** lo hago con ayuda · **3** lo hago solo y lo enseño.\n\n**Bloque 1 · Modelador BIM Profesional**\n1. Configuro un proyecto desde cero: plantilla, unidades, niveles, rejillas y estándar de nomenclatura.\n2. Creo familias paramétricas desde cero, con parámetros de tipo y de instancia.\n3. Modelo la estructura completa (columnas, vigas, losas, cimentación) coherente con la arquitectura.\n4. Genero planos, cortes, elevaciones y cuadros automáticamente desde el modelo.\n5. Defino y aplico el LOD/LOI que corresponde a cada entregable.\n\n**Bloque 2 · Coordinador BIM**\n6. Configuro worksets y trabajo en un archivo central con varias personas a la vez.\n7. Federo modelos de varias disciplinas manteniendo coordenadas compartidas.\n8. Corro clash detection en Navisworks configurando reglas, tolerancias y tipos de choque.\n9. Gestiono incidencias: reporte, asignación, seguimiento y comunicación por BCF.\n10. Monto y mantengo un CDE bajo ISO 19650: estructura, versiones y flujos de aprobación.\n\n**Bloque 3 · BIM Manager 4D-5D**\n11. Redacto un BIM Execution Plan (BEP) completo.\n12. Vinculo el modelo con el cronograma y simulo la secuencia constructiva (4D).\n13. Extraigo metrados confiables del modelo y los valido antes de entregarlos.\n14. Armo un presupuesto 5D con APUs vinculado al modelo y controlo desviaciones.\n15. Audito el modelo de un tercero y decido si se aprueba o se rechaza.\n\n**Bloque 4 · Especialista BIM+IA**\n16. Creo scripts de Dynamo que automatizan tareas repetitivas reales.\n17. Escribo Python dentro de Dynamo o contra la Revit API, aunque sea básico.\n18. Uso IA para generar documentación o memorias técnicas de mis proyectos.\n19. Escribo prompts técnicos efectivos y verifico el resultado contra la norma aplicable.\n20. Diseño mi propia rutina de automatización de punta a punta.\n\n### Cómo se calcula el nivel\n- Cada bloque suma hasta 15 puntos. Un bloque está **dominado** con el 70 % o más (10,5 de 15).\n- Tu nivel es el **último bloque dominado de forma consecutiva desde el 1**: no se es Coordinador sin dominar el modelado.\n- Un bloque dominado fuera de la racha es conocimiento disperso: suma, pero no sube el nivel.\n- Lo siguiente que conviene estudiar son las competencias con 0 o 1 del primer bloque no dominado.\n\n## Qué revisar antes de dar el resultado\n\n- [ ] Las 20 respondidas (si falta alguna, el resultado es parcial y se dice).\n- [ ] El nivel respeta la regla consecutiva.\n- [ ] Se nombran las competencias flojas concretas, no un «te falta práctica».\n\n## Errores frecuentes\n\n- Puntuarse 3 por haber visto un tutorial: 3 es «lo hago solo y lo enseño».\n- Saltar al bloque de IA sin el de modelado.\n\n## Fuentes y qué falta confirmar\n\nBanco de preguntas y regla de evaluación del Test de Nivel BIM de Design Modeling Academy (`test-nivel-bim/app.html`), tomados del temario del Máster Internacional BIM + IA (12 módulos en 4 bloques). Es una autoevaluación orientativa: **no es una certificación ni una validación oficial de competencias.**\n\n## El plano lo firmas tú\n\nEl test es una brújula, no un diploma: el nivel real lo demuestra el modelo y el plano que entregas con tu firma.\n\n**De Design Modeling Academy:** [Test de Nivel BIM, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form), con tu informe por bloque. La ruta completa por bloques es el [Máster Internacional BIM + IA](https://designmodelingacademy.com).\n"
 },
 {
  "id": "revit-errores-con-ia",
  "titulo": "Resolver errores de Revit con IA sin creerle a ciegas",
  "bloque": "bim-ia",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Los 10 errores de Revit que más tiempo hacen perder, el prompt para cada uno, la comprobación que separa usar la IA de creerle y lo que nunca hay que preguntarle.",
  "etiquetas": [
   "Revit",
   "IA",
   "ChatGPT",
   "Claude",
   "advertencias",
   "warnings",
   "duplicados",
   "vínculos",
   "cuadros de cantidades",
   "prompts",
   "privacidad"
  ],
  "recurso": {
   "nombre": "Guía Revit + IA, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form"
  },
  "archivo": "06-revit-errores-con-ia.md",
  "contenido": "# Resolver errores de Revit con IA sin creerle a ciegas\n\n## Cuándo usarla\n\nCuando Revit te da un aviso, algo no se ve o un número no cuadra, y quieres que el agente te ayude a entender qué pasa y por dónde buscar. **La IA sirve para entender y ordenar la búsqueda. No para decidir.**\n\n## Los cuatro datos que tu agente te tiene que pedir\n\n1. **La versión de Revit** (los menús cambian entre versiones).\n2. **La disciplina** (el mismo aviso se resuelve distinto en estructuras que en instalaciones).\n3. **Qué ya intentaste** (es el dato que más tiempo ahorra).\n4. **El mensaje literal,** copiado tal cual, en el idioma en que salió.\n\nY antes de pegar nada: tapa la ruta del archivo, el nombre del cliente y los códigos de contrato. Muchos despachos tienen acuerdos de confidencialidad.\n\n## Método paso a paso: los 10 errores\n\n| # | Lo que ves | Qué suele ser | La comprobación |\n|---|---|---|---|\n| 1 | El elemento no aparece en la vista | Rango de vista, región de recorte, categoría apagada en VV/VG, filtro de vista u oculto a mano | Escribe **RR** (Reveal Hidden Elements): si sale en rojo, estaba oculto a mano |\n| 2 | «Highlighted walls overlap» | Dos muros en el mismo sitio; uno se ignora al calcular habitaciones y el cuadro de áreas sale mal | En Warnings, **Show** te lleva a los dos; si al borrar uno se van cotas, deshaz y borra el otro |\n| 3 | «Constraints are not satisfied» | Cotas bloqueadas, alineaciones o candados | Antes de abrir un candado, averigua qué quiso fijar quien lo puso |\n| 4 | «Circular chain of references» en una familia | Fórmulas que dependen de sí mismas | Pásale la lista completa de parámetros y fórmulas; prueba la solución con tres juegos de valores, uno extremo |\n| 5 | El archivo pesa más y va lento | Advertencias acumuladas, CAD importado en familias, grupos, vistas abiertas, topografía densa | Trabaja sobre una copia: purgar es irreversible al guardar |\n| 6 | «There are identical instances in the same place. This will result in double counting in schedules.» | Dos elementos idénticos encima | Anota la cantidad del cuadro antes de borrar; después tiene que bajar exactamente en los duplicados borrados |\n| 7 | Cotas o etiquetas huérfanas | Se borró lo que medían | Antes de emitir, filtra el cuadro de advertencias por «orphaned» |\n| 8 | «The linked file could not be found» | Ruta que ya no existe | Ruta relativa y una convención de carpetas común al equipo |\n| 9 | «Highlighted elements are joined but do not intersect» | Unión hecha antes de mover la geometría | Resuelve tres a mano y mira qué cambia antes de limpiar en masa |\n| 10 | El cuadro de cantidades no cuadra | Filtros, duplicados, fases, grupos o redondeo | Cuenta a mano un tramo pequeño y compáralo con el cuadro filtrado a ese tramo |\n\n## Qué revisar antes de aplicar la respuesta\n\n1. **¿La ruta del menú existe?** Ábrela antes de creer el resto. Si inventó el menú, probablemente inventó el porqué.\n2. **¿Cambió el número que tenía que cambiar?** Anota advertencias, cantidades o peso antes; vuelve a mirar después.\n3. **¿Qué se llevó por delante?** Borrar un muro duplicado se lleva sus cotas; purgar se lleva familias.\n\nTrabaja sobre una copia hasta que **entiendas** la solución, no hasta que funcione.\n\n## Lo que nunca se le pregunta a la IA\n\n- **Dimensionamiento** («¿qué sección pongo?»): no tiene tus cargas, tu norma ni tu suelo.\n- **Cumplimiento de norma** («¿esto cumple la NEC?»): mezcla versiones sin avisar.\n- **Cualquier cosa que termine en una firma.**\n- **Datos del cliente.**\n\n## Errores frecuentes\n\n- Resumir el mensaje en vez de copiarlo literal.\n- Dar por resuelto un aviso porque desapareció de la pantalla.\n- Ignorar el cuadro de advertencias hasta que algo duele: un modelo con 400 avisos sin leer es un presupuesto con 400 sorpresas.\n\n## Fuentes y qué falta confirmar\n\nGuía «Revit + ChatGPT: resuelve errores con IA» de Design Modeling Academy (publicada). Textos de aviso de los errores 6 y 9 comprobados el 1-dic-2026 contra los artículos de soporte de Autodesk («Identical Instances in same place warning in Revit» y «Highlighted elements are joined but do not intersect…»). Los demás textos son los de la guía publicada; si en tu versión el mensaje cambia, manda el literal.\n\n## El plano lo firmas tú\n\nLos prompts son puntos de partida, no soluciones automáticas. Ninguna respuesta de una IA sustituye el criterio ni la responsabilidad de quien firma el proyecto.\n\n**De Design Modeling Academy:** [Guía Revit + IA con los 10 prompts para copiar, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form).\n"
 },
 {
  "id": "ia-conectada-a-revit",
  "titulo": "IA conectada a Revit: revisar el modelo (niveles, cantidades) sin entregar un número sin comprobar",
  "bloque": "bim-ia",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Qué conexión usar para preguntarle al modelo, qué preguntas sirven para revisar antes de entregar (niveles duplicados, conteos, cantidades) y por qué cada número se comprueba en Revit.",
  "etiquetas": [
   "Revit",
   "MCP",
   "IA",
   "Claude",
   "ChatGPT",
   "pyRevit",
   "NonicaTab",
   "Autodesk Assistant",
   "Revit 2027",
   "niveles duplicados",
   "cantidades",
   "metrado",
   "revisión de modelo"
  ],
  "recurso": {
   "nombre": "Guía Revit + IA, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form"
  },
  "archivo": "07-ia-conectada-a-revit.md",
  "contenido": "# IA conectada a Revit: revisar el modelo sin entregar un número sin comprobar\n\n## Cuándo usarla\n\n- Quieres preguntarle cosas al modelo («cuántos muros», «qué niveles hay») sin exportar a Excel.\n- Vas a revisar un modelo antes de entregarlo o de sacar cantidades.\n- Alguien te dijo que «la IA de Revit modela sola» y quieres saber qué es verdad.\n\n## Primero, lo que es verdad hoy (comprobado)\n\n- **Hasta Revit 2026 no hay funciones de IA dentro de Revit.** Lo dice Autodesk en su artículo de soporte «What are Revit AI-driven features in Revit?».\n- **Autodesk Assistant** está en **Revit 2027**. Sin el *Tech Preview* activado solo da instrucciones manuales; con el Tech Preview (Settings del panel → Technology Preview) puede consultar el modelo y ejecutar tareas.\n- **Revit Public MCP Server**, Technical Preview para **Revit 2027**: conecta un cliente de IA como Claude Desktop o Cursor para consultar el modelo, buscar elementos, leer parámetros, generar informes, exportar vistas y navegar a elementos. Corre en tu equipo; lo que devuelve sí pasa al cliente de IA que configures.\n- **NonicaTab FREE** (Autodesk App Store) trae un *AI Connector* MCP de lectura y análisis, con compatibilidad declarada de Revit 2020 a 2027.\n- En el workshop en vivo de Design Modeling Academy del 17-nov-2026 se mostró **ChatGPT + pyRevit + un servidor MCP de código abierto** en Revit 2026, y **Claude de escritorio + NonicaTab** en Revit 2025. Las dos conexiones eran **de lectura: consultan, no modelan.** Si le pides que modele y no hace nada, no está mal instalado.\n\n## Método paso a paso\n\n1. **Elige la conexión por lo que necesitas,** no por la moda: preguntar al modelo (lectura) o automatizar tareas (Autodesk Assistant en 2027, o Dynamo; ver `dynamo-automatizar-revit`).\n2. **Trabaja sobre una copia** del modelo y tapa los datos del cliente.\n3. **Haz preguntas de revisión, concretas y verificables:**\n   - «Lista todos los niveles con su nombre y elevación, ordenados por elevación, y marca los que estén a la misma altura.»\n   - «Cuenta los elementos por categoría: muros, puertas, columnas, vigas, losas.»\n   - «Lista los tipos de [categoría] y cuántos ejemplares tiene cada uno.»\n   - «¿Hay vistas que no estén en ninguna hoja?»\n4. **Anota la respuesta y compruébala en Revit,** con un filtro o un cuadro de planificación.\n5. **Decide tú.** Que haya tres niveles a la misma cota puede ser un error o algo intencional: eso se mira en el modelo.\n\n### Lo que pasó en vivo (17-nov-2026)\n- La IA respondió **1.880 muros y 75 puertas** en segundos. El filtro de Revit dio **1.859 muros** y 75 puertas. Las puertas coincidieron; los muros, no: 21 de diferencia que no se notan en una conversación y sí en un metrado.\n- En el resumen del modelo avisó de **3 niveles a la misma altura (8,70 m).** Útil como alerta; la decisión fue humana.\n\n## Qué revisar antes de entregar\n\n- [ ] Cada número que sale de la IA y va a una tabla está comprobado con un filtro o un cuadro de Revit.\n- [ ] Los niveles duplicados o con cota repetida están resueltos o justificados.\n- [ ] Los duplicados («identical instances») están limpios antes de sacar cantidades.\n- [ ] Sabes con qué versión de Revit y qué conexión obtuviste cada dato.\n\n## Errores frecuentes\n\n- Pasar el número de la IA directo al metrado.\n- Esperar que una conexión de lectura modele.\n- Prometer funciones de IA «de Revit» en versiones que no las tienen.\n- Pegar rutas y nombres del cliente en un servicio externo.\n\n## Fuentes y qué falta confirmar\n\n- Workshop «IA conectada a Revit», 17-nov-2026 (clips de 1.880/1.859 muros y de los niveles a 8,70 m).\n- Autodesk: «What are Revit AI-driven features in Revit?» (verificado el 11-ago-2026); «Autodesk Assistant provides manual instructions instead of performing model operations in Revit 2027» y «Revit Public MCP Server (Tech Preview)», help.autodesk.com, Revit 2027 (consultados el 1-dic-2026).\n- NonicaTab FREE: ficha del Autodesk App Store, comprobada el 26-nov-2026.\n- Las funciones en *Tech Preview* cambian rápido: confirma en tu versión.\n\n## El plano lo firmas tú\n\nLa IA lee el modelo. El número que se entrega lo decide quien firma.\n\n**De Design Modeling Academy:** [Guía Revit + IA, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-guia-revit-chatgpt-form) y el artículo [La IA de Revit, paso a paso](https://funnel.dgdesignmodeling.com/post/ia-en-revit-paso-a-paso-como-activarla). El uso de IA dentro de la metodología BIM es un bloque entero del [Máster Internacional BIM + IA](https://designmodelingacademy.com).\n"
 },
 {
  "id": "coordinacion-navisworks",
  "titulo": "Coordinación BIM en Navisworks: del NWC a la reunión sin una lista infinita de choques",
  "bloque": "bim-ia",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Las 7 fases de un ciclo de coordinación con Clash Detective, la tabla de tipos y tolerancias de arranque por par de disciplinas y los 4 errores que convierten la detección en ruido.",
  "etiquetas": [
   "Navisworks",
   "coordinación",
   "clash detection",
   "Clash Detective",
   "interferencias",
   "NWC",
   "NWF",
   "BEP",
   "tolerancias",
   "search sets",
   "reunión de coordinación"
  ],
  "recurso": {
   "nombre": "Máster Internacional BIM + IA (módulo de coordinación)",
   "url": "https://designmodelingacademy.com"
  },
  "archivo": "08-coordinacion-navisworks.md",
  "contenido": "# Coordinación BIM en Navisworks: del NWC a la reunión\n\n## Cuándo usarla\n\n- Vas a montar o revisar un ciclo de detección de choques.\n- Un test te devolvió miles de resultados y nadie sabe por dónde empezar.\n- Preparas la reunión de coordinación.\n\n**Un choque que no tiene ID, vista, responsable y estado no existe para el proyecto.**\n\n## Método paso a paso: las 7 fases\n\n**A · Antes de federar.** BEP (o acuerdo escrito) con origen compartido, unidades, nomenclatura de archivos, frecuencia de entrega y responsable por disciplina. Niveles y rejillas iguales en nombre y cota. Todas las disciplinas exportan el NWC con **la misma opción de coordenadas** (Shared o Project Internal), desde una vista 3D dedicada, con IDs y parámetros activados.\n\n**B · Al federar.** El NWF abre todos los NWC desde ruta fija. Prueba de origen: un elemento común en dos disciplinas coincide en planta y cota. Unidades primero, después alineación. Ninguna transformación «para que cuadre» sin documentar. *Search sets* por disciplina y sistema (no selection sets estáticos), exportados a XML. Nada oculto que deba coordinarse: lo oculto no entra al test. Se trabaja en NWF; el NWD es instantánea.\n\n**C · Configurar los tests.** Uno por par de disciplinas, con nombre («EST vs HVAC · Hard»), selecciones A y B desde los search sets, reglas de ignorar activas (Items in Same File; Items with Coincident Snap Points en MEP; Insulation Thickness en Clearance), lo que no se cruza decidido por escrito, un test de Duplicates por modelo y la configuración exportada a XML.\n\n| Par | Tipo | Tolerancia de arranque |\n|---|---|---|\n| Estructura vs MEP | Hard | 0 – 10 mm |\n| Estructura vs Arquitectura | Hard | 10 mm |\n| MEP vs MEP | Hard | 10 – 25 mm |\n| Tuberías o ductos con aislamiento vs cualquiera | Clearance | el espesor real del aislamiento |\n| Ductos y equipos vs estructura y cielo | Clearance | el acceso que exija el BEP |\n| Cada modelo contra sí mismo | Duplicates | 0 |\n\nLas tolerancias son **valores de arranque, no de norma**: manda el BEP.\n\n**D · Triage.** Agrupa por causa (un ducto que cruza doce vigas es un problema, no doce). Clasifica: **crítico** (toca estructura, obliga a rediseñar un sistema o impide instalar/mantener), **importante** (desvío local, altura libre), **ignorable** (menor que la tolerancia de obra, ajuste en obra, geometría de modelado). Falsos positivos: **Approved con motivo escrito, nunca borrados.**\n\n**E · Documentar.** Cada choque: ID de Navisworks, nombre que describe el problema, viewpoint, disciplina responsable, estado, fecha de detección y compromiso. Estados de Navisworks: New → Active → Reviewed → Approved o Resolved. Informe en HTML (Tabular), XML o As Viewpoints; BCF no es nativo de Navisworks. Sale 24 h antes de la reunión.\n\n**F · La reunión.** 60–90 min: compromisos anteriores, críticos nuevos, importantes, decisiones. Modelo en vivo. Alguien con poder de decisión por disciplina. Acta el mismo día con el ID de cada choque.\n\n**G · Cierre de ciclo.** Reemplazar NWC en la ruta fija, repetir la prueba de origen, **Update All** con los mismos tests, leer estados y regresiones, anotar métricas por par **antes** de Compact.\n\n## Qué revisar antes de entregar el informe\n\n- [ ] Todos los NWC con la misma opción de coordenadas y la prueba de origen hecha.\n- [ ] Ningún test «todo contra todo».\n- [ ] Cada choque del informe con ID, viewpoint, responsable, estado y fecha.\n- [ ] Los descartados están Approved con motivo, no borrados.\n- [ ] Métricas del ciclo anotadas antes de compactar.\n\n## Errores frecuentes\n\n1. **«Todo contra todo»:** 4.312 resultados que nadie lee.\n2. **Tolerancia cero en todos los pares:** el informe se llena de solapes de enlucido.\n3. **Borrar en vez de aprobar:** vuelve como New cada ciclo.\n4. **Coordinar por capturas de pantalla:** sin ID ni estado, se discute tres veces.\n\n## Fuentes y qué falta confirmar\n\nChecklist de coordinación BIM en Navisworks de Design Modeling Academy, comprobado contra la documentación oficial de Navisworks Manage 2026 y 2027 (help.autodesk.com): tipos de test, estados, reglas, sets, lector de Revit e informes. Nada pendiente.\n\n## El plano lo firmas tú\n\nEste ciclo organiza la coordinación; no sustituye el criterio de quien coordina o firma, ni el BEP acordado con el cliente.\n\n**De Design Modeling Academy:** montar la coordinación para un equipo entero —BEP, roles, CDE y el 4D-5D que sale después— es el bloque de coordinación del [Máster Internacional BIM + IA](https://designmodelingacademy.com). Más recursos gratis en [el hub de recursos](https://funnel.dgdesignmodeling.com/recursos).\n"
 },
 {
  "id": "revit-origenes-y-vinculos",
  "titulo": "Los 3 orígenes de Revit: por qué el vínculo aparece a kilómetros y cómo acordarlo",
  "bloque": "bim-ia",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Origen interno, punto base del proyecto y punto de reconocimiento; las opciones de posicionamiento al vincular; y el acuerdo de coordenadas que se toma antes de modelar.",
  "etiquetas": [
   "Revit",
   "origen interno",
   "punto base",
   "punto de reconocimiento",
   "coordenadas compartidas",
   "vínculos",
   "federación",
   "posicionamiento"
  ],
  "recurso": {
   "nombre": "Test de Nivel BIM, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form"
  },
  "archivo": "09-revit-origenes-y-vinculos.md",
  "contenido": "# Los 3 orígenes de Revit\n\n## Cuándo usarla\n\n- Vinculaste el modelo de estructura y apareció lejos del de arquitectura.\n- Vas a empezar un proyecto con varias disciplinas.\n- Vas a exportar a Navisworks (ver `coordinacion-navisworks`).\n\n## Lo que hay que saber\n\n1. **Origen interno.** Nunca se mueve. La geometría del modelo debe quedar dentro de un radio de 16 km de él.\n2. **Punto base del proyecto.** Tu referencia local: una esquina, un cruce de ejes.\n3. **Punto de reconocimiento.** Las coordenadas reales del terreno.\n\nAl crear un modelo, el punto base y el de reconocimiento nacen sobre el origen interno. Los tres se muestran en **Visibilidad/Gráficos → Emplazamiento**.\n\n## Método paso a paso\n\n1. **Antes de modelar, acuerda por escrito** (en el BEP) qué disciplina es la anfitriona y cómo se comparten las coordenadas.\n2. **Al vincular**, Revit pide la posición: *Auto - Origin to Origin*, *Auto - Project Base Point to Project Base Point* (solo al vincular Revit) o *Auto - By Shared Coordinates*.\n3. **Si eliges coordenadas compartidas y los modelos no las comparten,** Revit coloca el vínculo **centro a centro**. Esa es la causa típica del «apareció a kilómetros».\n4. **Con varios vínculos,** coordina una posición compartida con todo el equipo; no muevas el vínculo a ojo.\n5. **Comprueba** con un elemento común (una rejilla, una columna) que los modelos coinciden en planta y en cota.\n\nLos nombres de las opciones en español cambian con el idioma y la versión: léelos en tu pantalla.\n\n## Qué revisar antes de entregar\n\n- [ ] Toda la geometría a menos de 16 km del origen interno.\n- [ ] El BEP dice quién publica las coordenadas y cómo se vincula.\n- [ ] La prueba del elemento común da coincidencia en planta y cota.\n- [ ] Nadie movió un vínculo «para que cuadre» sin dejarlo anotado.\n\n## Errores frecuentes\n\n- Que cada disciplina use un origen distinto.\n- Arreglarlo moviendo el vínculo a ojo: se descuadra de nuevo al recargar o al exportar.\n- Exportar NWC con opciones de coordenadas distintas por disciplina.\n\n## Fuentes y qué falta confirmar\n\nAyuda oficial de Revit (help.autodesk.com), comprobada el 26-nov-2026: «About the Internal Origin» (Revit 2027), «Positioning for Imports and Links» y «Display Coordinate Origin Points». Nada pendiente.\n\n## El plano lo firmas tú\n\nTu agente te ayuda a ordenar el acuerdo y la revisión; la decisión de coordenadas del proyecto la toma el equipo y la firma quien responde por el modelo.\n\n**De Design Modeling Academy:** [Test de Nivel BIM, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form), para ver si ya estás listo para coordinar disciplinas.\n"
 },
 {
  "id": "dynamo-automatizar-revit",
  "titulo": "Automatizar Revit con Dynamo y Python sin romper el modelo",
  "bloque": "bim-ia",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Qué automatizar primero (lo que solo lee), cómo instalar un script de Python en Dynamo, el simulacro antes de escribir y la compatibilidad IronPython 2 / CPython 3.",
  "etiquetas": [
   "Dynamo",
   "Python",
   "Revit API",
   "automatización",
   "advertencias",
   "duplicados",
   "vistas sin hoja",
   "renombrar vistas",
   "parámetros en lote",
   "IronPython",
   "CPython"
  ],
  "recurso": {
   "nombre": "Pack starter de Dynamo, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-script-dynamo-form"
  },
  "archivo": "10-dynamo-automatizar-revit.md",
  "contenido": "# Automatizar Revit con Dynamo y Python sin romper el modelo\n\n## Cuándo usarla\n\n- Haces a mano una tarea que se repite (renombrar vistas, llenar un parámetro, revisar advertencias).\n- Le vas a pedir al agente que te escriba o te explique un script.\n\n**Automatizar no es saber programar. Es saber qué tarea tuya se repite.**\n\n## Método paso a paso\n\n1. **Empieza por lo que solo lee.** No toca el modelo y se puede correr en un archivo vivo:\n   - Auditoría de advertencias a CSV (texto, gravedad e IDs).\n   - Elementos idénticos en el mismo sitio (devuelve IDs; no borra: tú eliges cuál conservar).\n   - Vistas que no están en ninguna hoja (excluye plantillas, tablas y navegadores).\n2. **Después, lo que escribe, siempre con simulacro:** renombrar vistas en lote, rellenar un parámetro en lote. El simulacro recorre el mismo camino que la ejecución real y te dice cuántos elementos no tienen el parámetro o lo tienen de solo lectura.\n3. **Instalar un script:** Revit → **Manage → Dynamo** → nuevo archivo → nodo **Python Script** → pega el código → conecta las entradas IN[0], IN[1]… (un *Code Block* sirve para textos y valores) → Dynamo en **Manual** → **Run**.\n4. **Guarda el proyecto antes** de correr cualquier script que escriba.\n5. **Compatibilidad:** escribe el código para que corra en IronPython 2 y en CPython 3 (Revit 2023 en adelante). Ejemplo: `u'%s' % x` en vez de `unicode(x)`, que no existe en Python 3.\n6. **Si el agente te escribe un script,** pídele que cite la clase o el método de la Revit API que usa y compruébalo en la documentación oficial antes de correrlo.\n\n## Qué revisar antes de correrlo en producción\n\n- [ ] Probado primero en una **copia** del proyecto.\n- [ ] Si escribe: simulacro leído y coincide con lo esperado.\n- [ ] Dynamo en Manual, no en Automatic.\n- [ ] El CSV abre bien en Excel (UTF-8 con BOM para que salgan los acentos).\n- [ ] Las llamadas a la API existen en tu versión.\n\n## Errores frecuentes\n\n- Correr un script que escribe con Dynamo en Automatic.\n- Confiar en un script que «funcionó» sin entender qué hace.\n- Usar `unicode()` y que el nodo reviente en Revit 2023+.\n- Dejar entradas IN[…] sin conectar (el nodo sale en rojo con el mensaje y la línea).\n\n## Fuentes y qué falta confirmar\n\nPack starter de Dynamo / Python de Design Modeling Academy. Sintaxis de los cinco scripts validada; las llamadas `Document.GetWarnings()`, `FailureMessage.GetDescriptionText()` / `GetFailingElements()` / `GetSeverity()`, `View.GetPlacementOnSheetStatus()` y `Parameter.StorageType` verificadas contra la documentación oficial de la Revit API. 🔶 Pendiente del pack: correr los cinco scripts dentro de Revit (lo dice su guía de montaje).\n\n## El plano lo firmas tú\n\nLos scripts se entregan tal cual, para aprender y adaptar. No sustituyen el criterio de quien firma el proyecto.\n\n**De Design Modeling Academy:** [Pack starter de Dynamo con los 5 scripts comentados, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-script-dynamo-form).\n"
 },
 {
  "id": "combinaciones-de-carga",
  "titulo": "Combinaciones de carga: 1,4 y 1,7 o 1,2 y 1,6, pero nunca mezcladas",
  "bloque": "calculo",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Cada norma trae su pareja de factores de carga y de reducción. Cómo elegir la de tu proyecto, declararla en la memoria y comprobar que el programa usa la misma.",
  "etiquetas": [
   "combinaciones de carga",
   "factores de mayoración",
   "factor de reducción",
   "phi",
   "E.060",
   "NEC-SE-CG",
   "ACI 318-19",
   "cortante",
   "memoria"
  ],
  "recurso": {
   "nombre": "Plantilla de memoria de cálculo verificable, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form"
  },
  "archivo": "11-combinaciones-de-carga.md",
  "contenido": "# Combinaciones de carga: nunca mezcladas\n\n## Cuándo usarla\n\n- Vas a configurar las combinaciones en el programa o a revisar las que generó.\n- La portada de tu memoria dice una norma y no estás seguro de que los factores sean de esa.\n- Te devolvieron la memoria «con el cálculo bien».\n\n## Lo que dice cada norma (para la combinación básica de carga muerta y viva)\n\n| Norma | Factores de carga | φ en cortante |\n|---|---|---|\n| E.060 Concreto Armado (Perú) | U = 1,4 CM + 1,7 CV (art. 9.2.1) | 0,85 (art. 9.3.2.3) |\n| ACI 318-19 | U = 1,4D (ec. 5.3.1a) y U = 1,2D + 1,6L + 0,5(Lr o S o R) (ec. 5.3.1b), Tabla 5.3.1 | 0,75 (Tabla 21.2.1) |\n| NEC-SE-CG (Ecuador), sección 3.4.3 | combinación 2: 1,2 D + 1,6 L + 0,5 máx[Lr; S; R] 🔶 | se diseña con los φ del capítulo de hormigón que aplique 🔶 |\n\nEl ACI usó 1,4 y 1,7 hasta la edición de 1999. ACI 318-02 bajó los factores a 1,2 y 1,6 **y bajó también el φ de cortante** de 0,85 a 0,75. Los factores anteriores quedaron en un apéndice que se eliminó en ACI 318-14.\n\n**Cada combinación viene con su factor de reducción.** Si mayoras con 1,2 y 1,6 y reduces el cortante con 0,85, te das un 13 % de resistencia a cortante que no existe (0,85 / 0,75 = 1,133).\n\n## Método paso a paso\n\n1. **Fija la norma de diseño y la norma con la que te revisan.** Si son distintas, decláralo.\n2. **Toma el juego completo de esa norma:** factores de carga **y** factores φ.\n3. **Revisa la configuración del programa.** Muchos generan combinaciones automáticas según la norma seleccionada: comprueba cuál está seleccionada y qué combinaciones creó.\n4. **Revisa las hojas propias.** Una hoja heredada puede traer 1,4/1,7 con φ = 0,85 (como la hoja clásica de zapatas) y estar bien para la E.060, pero no para ACI 318-19 o NEC.\n5. **Declara en la memoria** todas las combinaciones con su referencia, cuál resultó crítica y en qué dirección, y si las generó el software.\n\n## Qué revisar antes de entregar\n\n- [ ] La norma de la portada es la de los factores de carga y la de los φ.\n- [ ] Ninguna hoja auxiliar usa otra pareja de factores.\n- [ ] La memoria dice qué combinación gobernó cada elemento.\n- [ ] Si las combinaciones las generó el programa, alguien las revisó.\n\n## Errores frecuentes\n\n- Mezclar 1,2/1,6 con φ = 0,85.\n- Copiar una hoja de otro país sin mirar los factores.\n- Citar «la norma» sin edición: los factores cambiaron entre ediciones.\n\n## Fuentes y qué falta confirmar\n\n- E.060: arts. 9.2.1 y 9.3.2.3 leídos el 26-nov-2026 en la propuesta de Norma E.060 de 2019 publicada por el CIP. 🔶 Gabriel lo cruza con la E.060 vigente del RNE.\n- ACI 318-19: Tabla 5.3.1 y Tabla 21.2.1. Cambio histórico de ACI 318-02 comprobado en fuentes secundarias el 26-nov-2026.\n- 🔶 **Para Gabriel:** NEC-SE-CG §3.4.3: título y número comprobados en el índice, pero el PDF oficial no abrió (habitatyvivienda.gob.ec devolvió error); los factores van de memoria y hay que confirmarlos con el PDF. Las combinaciones con sismo y viento (NEC-SE-DS, ASCE 7) **no están** en el material validado de Design Modeling Academy y por eso esta guía no las lista.\n\n## El cálculo lo firmas tú\n\nTu agente puede revisar que la norma, los factores y los φ sean coherentes; la elección de norma y la verificación final son tuyas.\n\n**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form): cada número dice de dónde sale, con su norma, artículo y combinación.\n"
 },
 {
  "id": "cuantias-aci-nec",
  "titulo": "Cuantías de acero: el 1 % y el 8 % del ACI, el 3 % de la NEC",
  "bloque": "calculo",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Cuantía mínima y máxima de columnas, mínimo de vigas, máximo en pórticos especiales y retracción y temperatura en losas, con el artículo de cada una y cómo declararlas en la memoria.",
  "etiquetas": [
   "cuantía",
   "columnas",
   "vigas",
   "losas",
   "ACI 318-19",
   "NEC-SE-HM",
   "acero longitudinal",
   "pórticos especiales",
   "retracción y temperatura"
  ],
  "recurso": {
   "nombre": "Plantilla de memoria de cálculo verificable, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form"
  },
  "archivo": "12-cuantias-aci-nec.md",
  "contenido": "# Cuantías de acero: ACI 318-19 y NEC-SE-HM\n\n## Cuándo usarla\n\n- Vas a dar por buena una columna que el programa aprobó.\n- Diseñas con ACI y te revisan con la NEC (o al revés).\n- Vas a escribir la sección de verificaciones de la memoria.\n\nCuantía longitudinal = área de acero ÷ área bruta de la sección, en %. Una columna de 40 × 40 cm tiene 1.600 cm²: con 16 cm² está en 1 %.\n\n## Los límites, con su artículo\n\n| Elemento | ACI 318-19 | NEC-SE-HM |\n|---|---|---|\n| Columna, mínimo | 1 % (10.6.1.1) | 1 % |\n| Columna, máximo | 8 % (10.6.1.1); 6 % en pórticos especiales (18.7.4.1) | **3 %** |\n| Viga, mínimo | el mayor de 0,25√f'c/fy y 1,4/fy (9.6.1.2) | — |\n| Viga, máximo en pórticos especiales | 2,5 % (18.6.3.1) | — |\n| Losa, retracción y temperatura | 0,0018 del área bruta (24.4.3.2) | — |\n\nCon fy = 420 MPa y f'c hasta 31 MPa, en vigas manda 1,4/fy ≈ 0,33 %.\n\n## Método paso a paso\n\n1. **Fija con qué norma diseñas y con cuál te revisan.**\n2. **Calcula la cuantía real de cada tipo de columna** con las varillas del plano, no con el acero requerido.\n3. **Compárala con el límite de la norma con la que te revisan.**\n4. **Si la sección pide más acero del permitido,** no fuerces el límite: agranda la sección, sube f'c o revisa el modelo antes de aceptar esa demanda.\n5. **Decláralo en la memoria** en tres líneas: norma de diseño y de revisión; cuantía de cada tipo de columna con su sección y su área de acero; el límite y el artículo de donde sale.\n\n### Ejemplo (columna de 40 × 40 cm)\n- 1 % = 16 cm²: cumple las dos. 8 Ø16 mm = 16,1 cm².\n- 3 % = 48 cm²: cumple las dos (máximo NEC).\n- 4 % = 64 cm²: cumple ACI, no cumple NEC.\n- 12 Ø25 mm = 58,9 cm² = 3,7 %: dentro del ACI, fuera de la NEC. Es la columna que vuelve.\n\n## Qué revisar antes de entregar\n\n- [ ] Cuantía de cada tipo de columna dentro del máximo de la norma de revisión.\n- [ ] En pórticos especiales, 6 % (columnas) y 2,5 % (vigas) del ACI.\n- [ ] Mínimo de vigas y de retracción y temperatura en losas.\n- [ ] La memoria dice norma y artículo de cada límite.\n\n## Errores frecuentes\n\n- Que el programa esté configurado con ACI y nadie mire el 3 % de la NEC: el programa no marca error porque para su norma no lo hay.\n- «Más acero es más seguro»: con 4 % el armado cuesta colocarlo y vibrarlo, y los traslapes se amontonan.\n- Citar 8 % sin decir de qué norma.\n\n## Fuentes y qué falta confirmar\n\nArtículo «Cuantía de acero en columnas: el 1 % del ACI y el 3 % de la NEC» y carrusel de cuantías de Design Modeling Academy (diciembre de 2026). 🔶 **Para Gabriel:** está en la lista de datos técnicos que revisa antes de publicar (regla 0): artículos del ACI 318-19 y el 3 % de la NEC-SE-HM con la norma en mano. Revisa la versión vigente de la norma de tu proyecto.\n\n## El cálculo lo firmas tú\n\nTu agente puede calcular cuantías y comparar con los límites que le des; la norma aplicable y la verificación final son responsabilidad de quien firma.\n\n**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).\n"
 },
 {
  "id": "deflexiones-admisibles",
  "titulo": "Deflexiones admisibles: L/360, L/240, L/180 y cuál le toca a cada elemento",
  "bloque": "calculo",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "El límite depende del elemento, de lo que cuelga debajo y de si se calcula con carga viva o total. La tabla 1604.3 del IBC 2021, un ejemplo de 6 m y cómo declararlo.",
  "etiquetas": [
   "deflexión",
   "flecha",
   "L/360",
   "L/240",
   "L/180",
   "L/120",
   "IBC 2021",
   "correas",
   "naves",
   "entrepiso",
   "cielo raso",
   "servicio"
  ],
  "recurso": {
   "nombre": "Las 5 verificaciones en acero, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form"
  },
  "archivo": "13-deflexiones-admisibles.md",
  "contenido": "# Deflexiones admisibles\n\n## Cuándo usarla\n\n- Vas a revisar vigas, viguetas o correas por servicio.\n- Usas L/360 para todo «por seguridad».\n- Vas a escribir los estados límite de servicio en la memoria.\n\n## La tabla (IBC 2021, tabla 1604.3)\n\n| Elemento | Carga viva | Carga total |\n|---|---|---|\n| Entrepiso | L/360 | L/240 |\n| Cubierta con cielo raso de yeso o enlucido | L/360 | L/240 |\n| Cubierta con otro cielo raso | L/240 | L/180 |\n| Cubierta sin cielo raso | L/180 | L/120 |\n\nMientras más frágil es lo que depende del elemento, menos se le permite deformarse.\n\n## Método paso a paso\n\n1. **Arma la lista de elementos antes de abrir el programa:** vigas y viguetas de entrepiso; vigas y correas de cubierta con cielo de yeso; con otro cielo raso; correas sin cielo raso.\n2. **Asigna a cada grupo su límite** con carga viva y con carga total.\n3. **Revisa el perfil después,** no al revés.\n4. **Confirma la fuente:** si tu proyecto se revisa con otra norma o el pliego del cliente fija límites, mandan esos.\n\n### Ejemplo: luz de 6 m (6.000 mm)\nL/360 = 16,7 mm · L/240 = 25,0 mm · L/180 = 33,3 mm · L/120 = 50,0 mm.\nUna correa de nave sin cielo raso, con carga viva, admite 33,3 mm. Exigirle L/360 la obliga a 16,7 mm: la mitad. Con carga uniforme, la deflexión es inversamente proporcional a la inercia: la mitad de deflexión pide el doble de inercia, en cada correa de la nave.\n\n## Qué revisar antes de entregar\n\n- [ ] Cada grupo de elementos con su límite de carga viva y de carga total.\n- [ ] La fuente del límite escrita (IBC, norma local o pliego).\n- [ ] En la memoria, una tabla corta: elemento, límite con carga viva, límite con carga total, fuente.\n\n## Errores frecuentes\n\n- Correas de nave con L/360 «por seguridad»: encarece sin ganar nada.\n- Viga de entrepiso revisada con L/180: vibra y fisura los acabados.\n- Elegir el perfil primero y comprobar con el límite que uno recuerda.\n\n## Fuentes y qué falta confirmar\n\nArtículo «Deflexiones admisibles: L/360, L/240, L/180 y cuál le toca a cada elemento» de Design Modeling Academy (diciembre de 2026), que usa la tabla 1604.3 del IBC 2021. 🔶 **Para Gabriel:** está en la lista de datos técnicos que revisa (regla 0); confirmar la tabla con la norma en mano y si en Ecuador conviene citar un límite local además del IBC.\n\n## El cálculo lo firmas tú\n\nEl límite que aplica lo decide quien firma, según la norma o el pliego del proyecto.\n\n**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form): revisiones que el programa no resuelve solo.\n"
 },
 {
  "id": "ratios-robot",
  "titulo": "Ratios mayores que 1 en Robot: revisa el modelo antes de subir el perfil",
  "bloque": "calculo",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Antes de cambiar la sección por un ratio de 1,4 en Robot Structural Analysis, revisa apoyos, longitudes de pandeo y cargas. Si al corregir el modelo los ratios bajan, el perfil estaba bien.",
  "etiquetas": [
   "Robot Structural Analysis",
   "ratio",
   "eficiencia",
   "diseño de acero",
   "longitud de pandeo",
   "pandeo lateral",
   "apoyos",
   "liberaciones",
   "viento",
   "Code Parameters"
  ],
  "recurso": {
   "nombre": "Las 5 verificaciones en acero, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form"
  },
  "archivo": "14-ratios-robot.md",
  "contenido": "# Ratios mayores que 1 en Robot: el modelo antes que el perfil\n\n## Cuándo usarla\n\n- La verificación de acero en Robot Structural Analysis te da ratios de eficiencia de 1,2, 1,4 o más.\n- Tu primer impulso es subir todos los perfiles.\n\n**Caso real de un alumno de Design Modeling Academy:** una nave con ratios de 1,4 en las columnas. El problema no era la sección.\n\n## Método paso a paso\n\n1. **Apoyos y liberaciones.** ¿El apoyo del modelo (empotrado o articulado) es el que se va a construir? ¿Las liberaciones de barra coinciden con las conexiones reales? Un apoyo mal definido cambia los momentos de toda la columna.\n2. **Longitudes de pandeo.** En Robot: **Design → Steel Members Design → Options → Code Parameters**. Crea una etiqueta y define la longitud de cálculo en Buckling (y axis) y Buckling (z axis), con coeficiente o con el esquema de pandeo; para barras continuas con arriostres intermedios, la opción de arriostramiento interno. Un error típico que documenta Autodesk: coeficiente 1 en una columna que, por su vinculación, pide 2.\n3. **Pandeo lateral.** Que la verificación esté activada en los parámetros de norma de la barra y que su longitud considere los arriostres reales. Robot avisa «program has not performed lateral buckling verification» cuando no la hace.\n4. **Cargas y combinaciones.** Que el viento haya entrado con la dirección y el signo correctos, y que las combinaciones sean las de tu norma (ver `combinaciones-de-carga`).\n5. **Vuelve a correr la verificación.** Si los ratios bajan, el perfil estaba bien. Si no bajan, ahí sí: sección.\n\n## Qué revisar antes de entregar\n\n- [ ] Apoyos y liberaciones iguales a lo que se construye.\n- [ ] Cada grupo de barras con su etiqueta de Code Parameters y longitudes de pandeo coherentes.\n- [ ] Pandeo lateral verificado (sin el aviso de no verificación).\n- [ ] Viento y combinaciones revisados.\n- [ ] Recién entonces, el cambio de sección.\n\n## Errores frecuentes\n\n- Subir el perfil primero: encarece y esconde el error del modelo.\n- Dejar como longitud de pandeo la longitud total de la barra cuando hay arriostres intermedios.\n- Copiar la misma etiqueta de parámetros a todas las barras.\n\n## Fuentes y qué falta confirmar\n\n- Método: reel de Gabriel Pantoja para Design Modeling Academy (diciembre de 2026).\n- Autodesk, artículos de soporte de Robot Structural Analysis: «Too large efficiency ratio and incorrect section reported for steel member verification», «How to define buckling length for steel member», «Different buckling analysis results… (coeficientes de pandeo)» y «Program has not performed lateral buckling verification», consultados el 1-dic-2026. Los nombres de menú están en inglés: en español pueden cambiar.\n\n## El cálculo lo firmas tú\n\nTu agente puede ordenar la revisión y leer contigo los resultados; la decisión sobre el modelo y la sección es de quien firma.\n\n**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Trabajar esto con un instructor: [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).\n"
 },
 {
  "id": "conexiones-viga-columna",
  "titulo": "Uniones viga-columna en acero: cuáles pasan momento y cómo se modelan",
  "bloque": "calculo",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Seis formas de unir una viga de acero a una columna; tres solo pasan cortante (articuladas) y tres pasan momento (rígidas). Si el modelo dice una y el taller fabrica otra, tu análisis ya no es tu estructura.",
  "etiquetas": [
   "conexiones",
   "uniones",
   "acero",
   "viga-columna",
   "articulada",
   "rígida",
   "momento",
   "cortante",
   "AISC 360-16",
   "AISC 358-16",
   "placa de extremo",
   "WUF-W",
   "plano de taller"
  ],
  "recurso": {
   "nombre": "Las 5 verificaciones en acero, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form"
  },
  "archivo": "15-conexiones-viga-columna.md",
  "contenido": "# Uniones viga-columna en acero\n\n## Cuándo usarla\n\n- Vas a definir las liberaciones de las vigas en el modelo.\n- Revisas planos de taller contra el modelo.\n- El fabricante propone cambiar una unión «porque es más fácil».\n\n## Las seis\n\n| # | Unión | Pasa | En el modelo |\n|---|---|---|---|\n| 1 | Placa de cortante | cortante | articulada |\n| 2 | Ángulos dobles al alma | cortante | articulada |\n| 3 | Asiento | cortante | articulada |\n| 4 | Placa de extremo extendida | cortante + momento | rígida |\n| 5 | Placas de ala empernadas | cortante + momento | rígida |\n| 6 | Alas y alma soldadas a la columna | cortante + momento | rígida |\n\n## Método paso a paso\n\n1. **Decide el sistema antes de modelar:** qué pórticos resisten momento y cuáles solo cargas de gravedad.\n2. **Modela cada unión con la hipótesis de la que se va a construir:** articulada (1-3) o rígida (4-6). Si es semirrígida, el modelo necesita su rigidez rotacional real.\n3. **Escribe la hipótesis en el plano** (tipo de unión por eje o por tipo de viga), para que el taller no tenga que adivinar.\n4. **Revisa el plano de taller contra el modelo,** unión por unión.\n5. **Si el taller propone otra unión,** se vuelve al modelo antes de aceptarla.\n\n## Qué revisar antes de entregar\n\n- [ ] Cada viga con la liberación que corresponde a su unión real.\n- [ ] El tipo de unión está indicado en el plano.\n- [ ] Las uniones a momento corresponden a un tipo precalificado o tienen su diseño.\n- [ ] El plano de taller fue comparado con el modelo.\n\n## Errores frecuentes\n\n- Dejar el *default* del programa (empotrado) y construir ángulos al alma: el momento se va al centro del vano y las derivas salen mayores.\n- Modelar articulado y soldar alas completas «para que quede firme»: el pórtico atrae más sismo del calculado.\n\n## Fuentes y qué falta confirmar\n\n- Conexiones simples y a momento: AISC 360-16, Capítulo B (clasificación por momento-rotación) y Capítulo J.\n- 1, 2 y 3 como conexiones simples de cortante: AISC Steel Construction Manual, 15.ª ed., Parte 10.\n- 4, 5 y 6 como conexiones a momento precalificadas: ANSI/AISC 358-16, cap. 6 (placa de extremo extendida), cap. 7 (placas de ala empernadas, BFP) y cap. 8 (alas soldadas sin refuerzo y alma soldada, WUF-W). Capítulos comprobados en la tabla de conexiones de AISC 358.\n- 🔶 **Para Gabriel:** el número de apartado AISC 360-16 §B3.4 (4a «Simple Connections», 4b «Moment Connections») se citó de memoria.\n\n## El cálculo lo firmas tú\n\nTu agente puede cruzar el modelo con el plano de taller contigo; la clasificación y el diseño de cada unión los firma el responsable estructural.\n\n**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form). Las uniones se trabajan en el Módulo 3 de la [Especialización en Diseño Estructural BIM en Acero](https://designmodelingacademy.com/es/especializacion/diseno-estructural-bim-acero).\n"
 },
 {
  "id": "plano-estructural-contenido",
  "titulo": "Qué lleva un juego de planos estructurales",
  "bloque": "planos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Las láminas y los datos que un juego de planos estructurales tiene que traer para que se pueda construir y aprobar: notas generales, cimentación, columnas, losas, vigas, detalles, cuadros y planillas.",
  "etiquetas": [
   "planos estructurales",
   "láminas",
   "notas generales",
   "cimentación",
   "columnas",
   "vigas",
   "losas",
   "detalles",
   "cuadros",
   "planilla de acero",
   "escalas",
   "cajetín"
  ],
  "recurso": {
   "nombre": "Curso Desarrollo de Planos Estructurales con Metodología BIM",
   "url": "https://designmodelingacademy.com/es/curso/revit-planos"
  },
  "archivo": "16-plano-estructural-contenido.md",
  "contenido": "# Qué lleva un juego de planos estructurales\n\n## Cuándo usarla\n\n- Vas a armar el índice de láminas de un proyecto.\n- Quieres que tu agente revise si a tu juego de planos le falta algo antes de enviarlo.\n- Pasas de calcular a documentar.\n\nUn modelo solo vale si produce planos que se puedan construir. Y un plano se aprueba cuando quien lo revisa encuentra cada dato sin llamarte.\n\n## Método paso a paso: lo que tiene que estar\n\n1. **Notas generales y especificaciones.** Normas con su nombre y versión (como en la memoria); materiales con su resistencia (f'c, fy y acero estructural si lo hay); capacidad admisible del suelo y profundidad de desplante del estudio de suelos, con su autor; recubrimientos (75 mm para concreto vaciado contra el suelo, ACI 318-19 Tabla 20.5.1.3.1); cargas de uso consideradas. 🔶 Longitudes de desarrollo y traslapes, ganchos estándar y tolerancias: se ponen según tu norma (Gabriel confirma qué se cita).\n2. **Cimentación.** Planta con ejes y cotas, cada zapata identificada, y su detalle: dimensiones en planta, altura, desplante y acero en las dos direcciones. Muros de contención y cimentaciones profundas si las hay.\n3. **Columnas.** Sección y armado por tipo (longitudinal y transversal), por tramos de nivel.\n4. **Losas.** Planta por nivel con espesor, tipo de losa, acero y aberturas.\n5. **Vigas.** Elevaciones o despieces con acero superior, inferior y estribos, por eje o por tipo.\n6. **Escaleras y elementos especiales.** Con su armado.\n7. **Detalles constructivos.** Nudos, anclajes, cambios de sección, uniones de acero (con el tipo que supuso el modelo; ver `conexiones-viga-columna`).\n8. **Tablas de cantidades y especificaciones técnicas,** y la **planilla de acero** (ver `planilla-de-acero`).\n9. **Vistas suficientes:** plantas, alzados y cortes, e isométricos donde ayuden a entender.\n10. **Cada lámina con escala declarada y cajetín** (proyecto, contenido de la lámina, número, revisión y fecha, responsable y firma).\n\n## Qué revisar antes de entregar\n\n- [ ] El índice de láminas cubre todos los elementos del modelo.\n- [ ] Cada elemento del plano tiene su identificación y aparece en el cuadro o planilla que le toca.\n- [ ] Las notas generales dicen norma, materiales, suelo y recubrimientos.\n- [ ] Las escalas están declaradas y se pueden imprimir así.\n- [ ] Lo que dice el plano coincide con la memoria (ver `plano-memoria-revision-cruzada`).\n\n## Errores frecuentes\n\n- Notas generales copiadas de otro proyecto (otra norma, otro f'c, otro suelo).\n- Detalles «tipo» que no corresponden a ninguna pieza del proyecto.\n- Uniones de acero sin tipo indicado: el taller decide por ti.\n- Láminas con vistas a escalas distintas sin decirlo.\n\n## Fuentes y qué falta confirmar\n\n- Temario del workshop «Estrategias para aprobar tus planos estructurales» de Design Modeling Academy (21-may-2024, Gabriel Pantoja): detalles constructivos; tablas de cantidades y especificaciones técnicas; vistas en planta, alzados e isométricos; hojas y escalas para impresión; recomendaciones finales.\n- Temario y ficha del curso «Desarrollo de Planos Estructurales con Metodología BIM» (Revit): cimentaciones superficiales y profundas, muros de contención, armado de columnas, vigas y elementos de volumen, escaleras, planillas de acero y generación de planos, conexiones.\n- Guía de memoria de cálculo (normas con versión, materiales, estudio de suelos con autor).\n- 🔶 **Para Gabriel:** la presentación del workshop de 2024 está en Drive como PDF de imágenes y no se pudo leer como texto; esta lista sale de su temario. Que Gabriel confirme el orden de láminas que recomienda y qué datos exige la entidad que aprueba en Ecuador, que **no está** en el material de Design Modeling Academy y cambia por municipio.\n\n## El plano lo firmas tú\n\nTu agente puede armar el índice y señalar lo que falta; lo que va en cada lámina y su firma son responsabilidad del profesional.\n\n**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos).\n"
 },
 {
  "id": "revision-planos-antes-de-aprobacion",
  "titulo": "Revisar los planos estructurales antes de entregar o enviar a aprobación",
  "bloque": "planos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "Una pasada de revisión en el orden que encuentra más errores con menos tiempo: coherencia del juego, cada lámina, cruce con la memoria, salud del modelo y control de revisiones.",
  "etiquetas": [
   "revisión de planos",
   "aprobación",
   "municipio",
   "control de calidad",
   "cajetín",
   "revisiones",
   "escalas",
   "cotas",
   "anotaciones huérfanas",
   "coherencia",
   "entrega"
  ],
  "recurso": {
   "nombre": "Curso Desarrollo de Planos Estructurales con Metodología BIM",
   "url": "https://designmodelingacademy.com/es/curso/revit-planos"
  },
  "archivo": "17-revision-planos-antes-de-aprobacion.md",
  "contenido": "# Revisar los planos antes de entregar o enviar a aprobación\n\n## Cuándo usarla\n\n- Vas a mandar el juego de planos al cliente o a la entidad que aprueba.\n- Te devolvieron planos con observaciones y quieres que no vuelva a pasar.\n- Le vas a pedir a tu agente que lea el PDF del juego y te diga qué falta.\n\n**Lo que hace el agente:** lee el texto de los planos y la memoria que tú le pasas (PDF o tablas exportadas) y te devuelve una lista de hallazgos con lámina y dato. **No abre tu Revit ni tu AutoCAD**, no mide en el dibujo ni corrige nada.\n\n## Método paso a paso\n\n1. **Pide los requisitos de quien aprueba.** Cada entidad tiene su lista de láminas, formatos y firmas. No supongas la del proyecto anterior.\n2. **Coherencia del juego (tres búsquedas, un minuto):** el material, la norma y el tipo de suelo tienen que decir lo mismo en notas generales, láminas y memoria. Es la devolución más fácil de evitar.\n3. **Lámina por lámina:**\n   - Cajetín completo: número, contenido, revisión, fecha, responsable.\n   - Escala declarada; si hay vistas a escalas distintas, la lámina lo dice.\n   - Cada elemento identificado (zapata Z-1, columna C-2…) y presente en su cuadro.\n   - Cotas a ejes y niveles; ninguna cota o etiqueta huérfana.\n4. **Cruce con la memoria:** secciones, armados, cimentación, materiales y límites (guía `plano-memoria-revision-cruzada`).\n5. **Salud del modelo, si los planos salen de Revit:** cuadro de advertencias revisado (duplicados, anotaciones huérfanas), niveles sin duplicar, vistas trabajadas que sí están en una hoja (guía `ia-conectada-a-revit` y `dynamo-automatizar-revit`).\n6. **Control de revisiones:** cada cambio desde la última emisión con su nube y su entrada en la tabla de revisiones del cajetín.\n7. **Emite** un PDF con el juego completo en el orden del índice y guarda la versión emitida.\n\n## Qué revisar antes de entregar\n\n- [ ] Requisitos de la entidad que aprueba, cumplidos uno por uno.\n- [ ] Material, norma y suelo iguales en todo el juego y en la memoria.\n- [ ] Cajetín, escala e identificación en cada lámina.\n- [ ] Sin cotas ni etiquetas huérfanas.\n- [ ] Plano y memoria cruzados sin diferencias abiertas.\n- [ ] Tabla de revisiones al día.\n- [ ] La firma y el registro profesional en las láminas que lo exigen.\n\n## Errores frecuentes\n\n- Revisar solo «a ojo» lámina por lámina: los errores caros están entre láminas, y entre plano y memoria.\n- Emitir sin actualizar la tabla de revisiones: nadie sabe qué cambió.\n- Corregir el plano y no la memoria (o al revés).\n- Mandar el juego del proyecto anterior con nombres cambiados.\n\n## Fuentes y qué falta confirmar\n\n- Workshop «Estrategias para aprobar tus planos estructurales» de Design Modeling Academy (temario, 21-may-2024).\n- Guía de memoria de cálculo (devolución 6: el documento se contradice; las tres búsquedas).\n- Guía Revit + IA (anotaciones huérfanas, duplicados) y ayuda oficial de Revit 2027 sobre tablas de revisiones en el cajetín (help.autodesk.com, consultada el 1-dic-2026).\n- 🔶 **Para Gabriel:** las «recomendaciones finales» del workshop están en una presentación de imágenes que no se pudo leer como texto; conviene que las dicte para sumarlas a esta guía en la versión 1.1.\n\n## El plano lo firmas tú\n\nTu agente te ayuda a encontrar lo que falta antes de que lo encuentre el revisor. La revisión final y la firma son tuyas.\n\n**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos) y la [plantilla de memoria de cálculo, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).\n"
 },
 {
  "id": "plano-memoria-revision-cruzada",
  "titulo": "Revisión cruzada plano ↔ memoria de cálculo",
  "bloque": "planos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "La tabla de datos que tienen que decir lo mismo en el plano y en la memoria, y cómo pedirle al agente que la llene con tus dos documentos.",
  "etiquetas": [
   "plano",
   "memoria de cálculo",
   "revisión cruzada",
   "coherencia",
   "secciones",
   "armado",
   "materiales",
   "cimentación",
   "normas",
   "aprobación"
  ],
  "recurso": {
   "nombre": "Plantilla de memoria de cálculo verificable, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form"
  },
  "archivo": "18-plano-memoria-revision-cruzada.md",
  "contenido": "# Revisión cruzada plano ↔ memoria de cálculo\n\n## Cuándo usarla\n\n- Antes de enviar plano y memoria juntos.\n- Después de un cambio de arquitectura: es cuando uno de los dos se queda atrás.\n- Cuando el revisor dice «el modelo no corresponde a los planos».\n\n## Método paso a paso\n\n1. **Pásale al agente los dos documentos** (PDF con texto, o las tablas exportadas del modelo). Sin datos del cliente que no hagan falta.\n2. **Pídele que llene esta tabla,** una fila por dato, con lo que dice cada documento y dónde lo dice:\n\n| Dato | En la memoria | En el plano |\n|---|---|---|\n| Norma y versión | §4 Marco teórico | Notas generales |\n| f'c, fy, tipo de acero | §5 Parámetros | Notas generales |\n| Suelo: capacidad admisible, desplante, autor del estudio | §1 y §6 | Notas y lámina de cimentación |\n| Secciones por elemento | §3 tabla miembro–sección | Cuadros de columnas, vigas, losas |\n| Armado de cada tipo | §10 conclusión accionable | Despieces, cuadros, planilla |\n| Dimensiones de cada zapata | §10 | Detalle de cimentación |\n| Cargas de uso | §6 | Notas generales |\n| Límites de deflexión y deriva | §11 | (si se declaran) notas |\n| Tipo de unión de acero (articulada o rígida) | §3 / modelo | Detalles y plano de taller |\n| Software y versión | §1 | — |\n\n3. **Marca cada fila:** igual · distinto · falta en uno de los dos.\n4. **Resuelve las diferencias en el origen** (el modelo o el cálculo), no solo en el documento que salta a la vista. Después actualiza los dos.\n5. **Repite las tres búsquedas** (material, software, tipo de suelo) en ambos documentos.\n\n## Qué revisar antes de entregar\n\n- [ ] Ninguna fila en «distinto» o «falta».\n- [ ] Cada simplificación del modelo está declarada en la memoria.\n- [ ] La cuantía de las columnas del plano cumple el máximo de la norma de revisión (ver `cuantias-aci-nec`).\n- [ ] Las dimensiones de las zapatas del plano son las calculadas (ver `zapata-aislada`).\n\n## Errores frecuentes\n\n- Cambiar una sección en el modelo y en el plano, y no en la tabla miembro–sección de la memoria.\n- Memoria con un tipo de suelo y lámina de cimentación con otro.\n- Uniones dibujadas rígidas con un modelo articulado.\n\n## Fuentes y qué falta confirmar\n\nConstruida sobre la guía «La memoria de cálculo que se sostiene ante revisión» de Design Modeling Academy (las 12 secciones y las devoluciones 4 y 6) y las guías de zapata, cuantías y conexiones de este conector. No introduce valores normativos nuevos.\n\n## El plano lo firmas tú\n\nTu agente compara y marca diferencias; cuál de los dos documentos tiene razón lo decides tú, en el modelo y en el cálculo.\n\n**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).\n"
 },
 {
  "id": "planos-desde-revit",
  "titulo": "Del modelo de Revit al plano: láminas, vistas, tablas y emisión",
  "bloque": "planos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "validada",
  "resumen": "Cómo salen los planos estructurales del modelo en Revit: vistas en láminas, escalas, tablas de planificación y de armado, tabla de revisiones en el cajetín y exportación a PDF por conjuntos.",
  "etiquetas": [
   "Revit",
   "láminas",
   "sheets",
   "vistas",
   "viewport",
   "escala",
   "cajetín",
   "title block",
   "revisiones",
   "tablas de planificación",
   "schedules",
   "cómputo de materiales",
   "armadura",
   "PDF",
   "documentación estructural"
  ],
  "recurso": {
   "nombre": "Curso Desarrollo de Planos Estructurales con Metodología BIM",
   "url": "https://designmodelingacademy.com/es/curso/revit-planos"
  },
  "archivo": "19-planos-desde-revit.md",
  "contenido": "# Del modelo de Revit al plano\n\n## Cuándo usarla\n\n- Vas a documentar en Revit un proyecto que ya modelaste.\n- Te sale una vista en una sola lámina y la necesitas en otra.\n- Quieres que las tablas y la tabla de revisiones se actualicen solas.\n\nLos nombres de menú van en inglés, como en la ayuda de Autodesk; en tu idioma y versión pueden variar.\n\n## Método paso a paso\n\n1. **Una lámina (sheet) por plano del juego.** Cada lámina lleva su cajetín (title block) y se lista en el Project Browser, en *Sheets (all)*.\n2. **Coloca las vistas:** arrastra la vista desde el Project Browser a la lámina, o **View → Sheet Composition → Place View**. Se pueden colocar plantas, alzados, cortes, vistas 3D, detalles y vistas de dibujo.\n   - **Cada vista va en una sola lámina.** Si la necesitas en dos, duplica la vista.\n   - Leyendas y tablas sí pueden ir en varias láminas.\n   - Con *Align Views on a Sheet* y *Snap to Sheet* alineas las vistas entre láminas.\n3. **Escalas.** Si una lámina tiene vistas a escalas distintas, su parámetro *Scale* muestra «As indicated»; el cajetín tiene el parámetro de tipo *Scale Override (Multiple Values)* para otro texto.\n4. **Tipos de viewport** para que todas las vistas tengan el mismo título y línea.\n5. **Tablas que salen del modelo:**\n   - Tablas de planificación por categoría (columnas, vigas, zapatas) para los cuadros.\n   - **Material Takeoff** (View → Create → Schedules → Material Takeoff) para volúmenes de concreto. Ojo: Autodesk advierte que puede haber pequeñas diferencias de volumen con barridos o ciertas uniones.\n   - **Tabla de armadura (rebar schedule) con detalles de doblado:** agrega el campo *Bending Detail* y coloca la tabla en una lámina para ver el dibujo de cada barra.\n   - Plantillas de vista de tablas para que todas salgan iguales.\n6. **Revisiones.** El cajetín lleva una tabla de revisiones; registra cada emisión en *Sheet Issues/Revisions*, dibuja nubes de revisión en las vistas que cambiaron y la tabla de la lámina se llena sola.\n7. **Emitir.** **File → Export → PDF**, con un conjunto de vistas/láminas guardado (por ejemplo, «Juego para aprobación»), el orden de impresión y una regla de nombres con número y nombre de lámina. Puedes combinar todo en un archivo o uno por lámina.\n\n## Qué revisar antes de entregar\n\n- [ ] Todas las vistas trabajadas están en alguna lámina (las que no, son olvido o sobran; ver `dynamo-automatizar-revit`).\n- [ ] Escalas correctas y declaradas.\n- [ ] Tablas filtradas bien (fases, duplicados) y contrastadas con un conteo manual de un tramo.\n- [ ] Tabla de revisiones al día.\n- [ ] El conjunto de exportación incluye todas las láminas del índice, en orden.\n\n## Errores frecuentes\n\n- Querer poner la misma vista en dos láminas en vez de duplicarla.\n- Sacar volúmenes del Material Takeoff sin revisar casos con barridos o uniones.\n- Emitir sin nubes ni registro de revisión.\n- Cuadros que cuentan duplicados (ver `revit-errores-con-ia`, error 6).\n\n## Fuentes y qué falta confirmar\n\nAyuda oficial de Revit 2027 (help.autodesk.com), consultada el 1-dic-2026: «About Sheets», «Add Views to a Sheet», «About Revision Schedules on Sheets», «Add a Revision Schedule to a Title Block», «Create a Material Takeoff Schedule», «Material Takeoff Schedules», «Place a Rebar Schedule with Bending Details», «About Schedule View Templates», «Work with View/Sheet Sets for Export» y «Print to PDF». Temario del curso «Desarrollo de Planos Estructurales con Metodología BIM» (planillas de acero y generación de planos). Nada pendiente.\n\n## El plano lo firmas tú\n\nRevit dibuja lo que modelaste. Que eso sea lo que se debe construir lo decide y lo firma el profesional.\n\n**De Design Modeling Academy:** curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos).\n"
 },
 {
  "id": "planilla-de-acero",
  "titulo": "Planilla de acero: cuantificar por kilos, no por número de varillas",
  "bloque": "planos",
  "version": "1.0.0",
  "fecha": "2026-12-01",
  "estado": "revision-gabriel",
  "resumen": "El peso por metro de cada diámetro, cómo armar la planilla de acero con traslapes y desperdicio a la vista, y cómo sacarla del modelo con su detalle de doblado.",
  "etiquetas": [
   "planilla de acero",
   "varillas",
   "peso por metro",
   "kg/m",
   "cuantificación",
   "metrado",
   "traslapes",
   "presupuesto",
   "rebar schedule",
   "Revit"
  ],
  "recurso": {
   "nombre": "Test de Nivel BIM, gratis",
   "url": "https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form"
  },
  "archivo": "20-planilla-de-acero.md",
  "contenido": "# Planilla de acero: por kilos, no por número de varillas\n\n## Cuándo usarla\n\n- Vas a armar la planilla de acero del plano o el metrado para presupuesto.\n- Cuantificas «por varillas» y el presupuesto no cuadra con lo que se compra.\n\n## Peso por metro\n\nkg/m ≈ 0,00617 × d² (d en mm). Sale de la sección de la barra por la densidad del acero: π/4 × d² × 7.850 kg/m³ ÷ 10⁶. La tabla usa ese valor exacto; con el atajo 0,00617 los diámetros grandes salen hasta 5 g/m más altos.\n\n| Ø (mm) | kg/m |\n|---|---|\n| 8 | 0,395 |\n| 10 | 0,617 |\n| 12 | 0,888 |\n| 14 | 1,208 |\n| 16 | 1,578 |\n| 18 | 1,998 |\n| 20 | 2,466 |\n| 22 | 2,984 |\n| 25 | 3,853 |\n| 28 | 4,834 |\n| 32 | 6,313 |\n\nUna varilla de 12 mm y 12 m pesa 10,66 kg.\n\n## Método paso a paso\n\n1. **Una fila por marca de barra:** elemento, marca, diámetro, forma, longitud de corte, cantidad.\n2. **Longitud de corte con todo:** ganchos, dobleces y traslapes. 🔶 Las longitudes de traslape y de gancho salen de tu norma.\n3. **Peso = cantidad × longitud × kg/m.** Suma por diámetro: así se compra.\n4. **Desperdicio y empalmes por longitud comercial** como renglón aparte y visible, no escondido en un factor.\n5. **Si modelas el armado en Revit,** saca la planilla con una tabla de armadura y su detalle de doblado (ver `planos-desde-revit`) y compárala con un conteo manual de un elemento.\n\n## Qué revisar antes de entregar\n\n- [ ] Todas las marcas del plano están en la planilla y al revés.\n- [ ] Longitudes con traslapes y ganchos.\n- [ ] Totales por diámetro en kg.\n- [ ] La planilla coincide con la cuantía de la memoria (ver `plano-memoria-revision-cruzada`).\n\n## Errores frecuentes\n\n- Contar varillas sin longitudes: el presupuesto queda mal desde el primer renglón.\n- Olvidar los traslapes que nadie metió en el Excel.\n- Usar el peso de un diámetro en pulgadas para una barra en milímetros.\n\n## Fuentes y qué falta confirmar\n\nPost «¿Cuánto pesa cada varilla?» de Design Modeling Academy (diciembre de 2026). La tabla se comprobó el 1-dic-2026 con π/4 × d² × 7.850 kg/m³: coincide en los once diámetros. 🔶 **Para Gabriel:** está en su lista de revisión (pesos de varilla, 30-dic); y la planilla tipo y los traslapes por norma no tienen todavía material validado propio.\n\n## El plano lo firmas tú\n\nTu agente arma la planilla con tus marcas y longitudes; las longitudes de anclaje y traslape las define y firma el responsable.\n\n**De Design Modeling Academy:** [Test de Nivel BIM, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form): ¿ya estás listo para sacar cantidades del modelo? Y el curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos), con planillas de acero.\n"
 }
];
