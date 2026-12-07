---
id: zapata-aislada
titulo: Zapata aislada: dimensionar y verificar antes de dibujar
bloque: recursos
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Del estudio de suelos a las dimensiones de una zapata aislada, con el cortante, el punzonamiento y la flexión que hay que revisar, y el error de copiarla del proyecto anterior.
etiquetas: zapata, cimentación, punzonamiento, cortante, estudio de suelos, excentricidad, ACI 318
recurso: Calculadora de Zapatas gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-calculadora-zapatas-form
---

# Zapata aislada: dimensionar y verificar antes de dibujar

## Cuándo usarla

- Vas a predimensionar una zapata aislada bajo una columna.
- Te pasaron una zapata «que siempre ha funcionado» y la quieres reutilizar.
- La columna baja carga **y momento**, y la hoja solo revisa P/A.

## Qué le pides al usuario antes de empezar

1. Del estudio de suelos: capacidad admisible **a la profundidad de desplante que se va a usar**, asentamiento esperado y diferencial admisible, nivel freático y la recomendación de tipo de cimentación.
2. Cargas de servicio de la columna: muerta (PD) y viva (PV), y el momento si lo hay.
3. Columna (lados a y b), posición (interior, de borde o de esquina), f'c, fy, peso específico del suelo y del concreto, altura de relleno y sobrecarga de piso.
4. **La norma con la que se diseña y con la que se revisa el proyecto.** Cambia los factores de carga y de reducción (ver la guía `combinaciones-de-carga`).

## Método paso a paso

Es el flujo de la hoja «Z-1 · Diseño de zapata aislada» de los cursos de Design Modeling Academy, el mismo que usa la Calculadora de Zapatas. Unidades: t, m, kg/cm².

1. **Esfuerzo neto del suelo.** γm = (γs + γc)/2. σn = σt·10 − γm·hf − S/C/1000 (t/m²; σt en kg/cm², S/C en kg/m²).
2. **Área en planta con cargas de servicio.** Az = (PD + PV)/σn.
3. **Lados.** T = √Az + (a − b)/2 y S = √Az − (a − b)/2, redondeados hacia arriba a 5 cm. Así los volados quedan iguales en las dos direcciones.
4. **Si hay momento, no basta con P/A.** e = M/P. Si e ≤ L/6: q = P/(B·L)·(1 ± 6e/L). Si e > L/6, la zapata deja de apoyar completa: q máx = 4P/[3B(L − 2e)] y la longitud apoyada es 3(L/2 − e) (Braja M. Das, *Fundamentos de ingeniería de cimentaciones*, cimentaciones cargadas excéntricamente).
   - Ejemplo comprobado: zapata de 1,80 × 1,80 m con 40 t. Sin momento: 1,23 kg/cm². Con 12 t·m (e = 0,30 m = L/6): 2,47 kg/cm² en un borde y cero en el otro. Con 18 t·m (e = 0,45 m): apoyo de 1,35 m y 3,29 kg/cm².
5. **Reacción neta última.** Wnu = Pu/(T·S). La hoja del curso usa Pu = 1,4·PD + 1,7·PV. 🔶 Esos factores son los de la E.060 (Perú) y del ACI anterior a 2002; con ACI 318-19 o NEC se usa 1,2D + 1,6L con otro φ. **Usa la pareja de tu norma, completa.**
6. **Peralte efectivo.** d = h − 0,075 m: 75 mm de recubrimiento para concreto vaciado contra el suelo (ACI 318-19, Tabla 20.5.1.3.1). El peralte efectivo del acero inferior no baja de 150 mm (ACI 318-19 §13.3.1.2).
7. **Cortante en una dirección, a d de la cara de la columna,** en las dos direcciones. Volado Lv = (T − a)/2. Vu = Wnu·S·(Lv − d) ≤ φVc = φ·0,53·√f'c·S·d.
8. **Punzonamiento, en un perímetro a d/2 de la columna** (ACI 318-19 §22.6.4.1). m = a + d, n = b + d, bo = 2(m + n). Vu = Pu − Wnu·m·n. φVc = el menor de: φ·0,27·(2 + 4/β)·√f'c·bo·d · φ·1,06·√f'c·bo·d · φ·0,27·(2 + αs·d/bo)·√f'c·bo·d, con β = a/b y αs = 40 interior, 30 de borde, 20 de esquina.
9. **Flexión en la cara de la columna,** cada dirección. Mu = Wnu·ancho·Lv²/2. Acero requerido con la cuantía que sale de Mu, y nunca menos que el mínimo de retracción y temperatura.
10. **Varillas.** N = As/Ab (mínimo 2); espaciamiento = (ancho − 2·recubrimiento − db)/(N − 1), redondeado hacia abajo a 2,5 cm.

## Qué revisar antes de entregar

- [ ] La capacidad admisible es la del estudio de **este** terreno y a **esta** profundidad.
- [ ] Si la columna baja momento, la presión máxima y el área apoyada están calculadas con e = M/P.
- [ ] Factores de carga y φ de la misma norma (y es la norma que dice la memoria).
- [ ] Cortante revisado a d de la cara en **las dos** direcciones, y punzonamiento a d/2.
- [ ] Flexión en la cara, con acero en las dos direcciones y su espaciamiento real.
- [ ] Recubrimiento de 75 mm y d ≥ 150 mm.
- [ ] El asentamiento se revisó aparte (en arcilla puede ser lo que manda).
- [ ] Las dimensiones del plano son las de la memoria (ver `plano-memoria-revision-cruzada`).

## Errores frecuentes

- **Copiar la zapata del proyecto anterior.** La misma columna de 40 t pide 1,45 m de lado con 2,0 kg/cm², 1,65 m con 1,5 y 2,00 m con 1,0. Copiar la de 1,45 m a un suelo de 1,0 kg/cm² le pasa 1,9 kg/cm²: casi el doble, y en el plano se ve igual.
- **Dimensionar solo con P/A** cuando la columna baja momento.
- **Revisar el cortante en la cara** en vez de a d, o olvidar una de las dos direcciones.
- **Mezclar factores**: mayorar con 1,2/1,6 y reducir con φ = 0,85.
- **Creer que si «el suelo aguanta» ya está.** Resistencia y asentamiento son dos revisiones distintas.
- **Cimentar sobre suelo orgánico.** No se cimenta sobre él.

## Fuentes y qué falta confirmar

- Método y fórmulas: `calculadora-zapatas/app.html` (réplica 1:1 de la hoja Z-1 del curso, verificada contra el Excel fuente).
- Suelos y ejemplo de copiar la zapata: artículo «La misma zapata no se comporta igual en arcilla, arena, limo o grava» (blog de Design Modeling Academy, 5-dic-2026).
- Excentricidad: Das, citado arriba; aritmética comprobada el 26-nov-2026.
- 🔶 **Para Gabriel:** los números de artículo ACI 318-19 §13.2.7.1, §13.2.7.2 y §13.3.1.1 se citaron de memoria; §22.6.4.1 y la Tabla 20.5.1.3.1 sí se comprobaron. Confirmar también si el acero mínimo de la hoja (0,0018·b·d) se mantiene así o se lleva a 0,0018·Ag como dice ACI 318-19 §24.4.3.2, y cómo presentar los factores 1,4/1,7 de la hoja a quien diseña con ACI 318-19 o NEC.

## El cálculo lo firmas tú

Esta guía es educativa y de predimensionamiento. Tu agente puede armar el borrador y ayudarte a revisar; no sustituye el criterio ni la responsabilidad del profesional que firma. La norma que manda es la vigente en tu proyecto.

**De Design Modeling Academy:** [Calculadora de Zapatas, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-calculadora-zapatas-form): con los datos de tu estudio de suelos te da dimensiones, cortante, punzonamiento y acero.
