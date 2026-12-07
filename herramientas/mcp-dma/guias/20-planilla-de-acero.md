---
id: planilla-de-acero
titulo: Planilla de acero: cuantificar por kilos, no por número de varillas
bloque: planos
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: El peso por metro de cada diámetro, cómo armar la planilla de acero con traslapes y desperdicio a la vista, y cómo sacarla del modelo con su detalle de doblado.
etiquetas: planilla de acero, varillas, peso por metro, kg/m, cuantificación, metrado, traslapes, presupuesto, rebar schedule, Revit
recurso: Test de Nivel BIM, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form
---

# Planilla de acero: por kilos, no por número de varillas

## Cuándo usarla

- Vas a armar la planilla de acero del plano o el metrado para presupuesto.
- Cuantificas «por varillas» y el presupuesto no cuadra con lo que se compra.

## Peso por metro

kg/m ≈ 0,00617 × d² (d en mm). Sale de la sección de la barra por la densidad del acero: π/4 × d² × 7.850 kg/m³ ÷ 10⁶. La tabla usa ese valor exacto; con el atajo 0,00617 los diámetros grandes salen hasta 5 g/m más altos.

| Ø (mm) | kg/m |
|---|---|
| 8 | 0,395 |
| 10 | 0,617 |
| 12 | 0,888 |
| 14 | 1,208 |
| 16 | 1,578 |
| 18 | 1,998 |
| 20 | 2,466 |
| 22 | 2,984 |
| 25 | 3,853 |
| 28 | 4,834 |
| 32 | 6,313 |

Una varilla de 12 mm y 12 m pesa 10,66 kg.

## Método paso a paso

1. **Una fila por marca de barra:** elemento, marca, diámetro, forma, longitud de corte, cantidad.
2. **Longitud de corte con todo:** ganchos, dobleces y traslapes. 🔶 Las longitudes de traslape y de gancho salen de tu norma.
3. **Peso = cantidad × longitud × kg/m.** Suma por diámetro: así se compra.
4. **Desperdicio y empalmes por longitud comercial** como renglón aparte y visible, no escondido en un factor.
5. **Si modelas el armado en Revit,** saca la planilla con una tabla de armadura y su detalle de doblado (ver `planos-desde-revit`) y compárala con un conteo manual de un elemento.

## Qué revisar antes de entregar

- [ ] Todas las marcas del plano están en la planilla y al revés.
- [ ] Longitudes con traslapes y ganchos.
- [ ] Totales por diámetro en kg.
- [ ] La planilla coincide con la cuantía de la memoria (ver `plano-memoria-revision-cruzada`).

## Errores frecuentes

- Contar varillas sin longitudes: el presupuesto queda mal desde el primer renglón.
- Olvidar los traslapes que nadie metió en el Excel.
- Usar el peso de un diámetro en pulgadas para una barra en milímetros.

## Fuentes y qué falta confirmar

Post «¿Cuánto pesa cada varilla?» de Design Modeling Academy (diciembre de 2026). La tabla se comprobó el 1-dic-2026 con π/4 × d² × 7.850 kg/m³: coincide en los once diámetros. 🔶 **Para Gabriel:** está en su lista de revisión (pesos de varilla, 30-dic); y la planilla tipo y los traslapes por norma no tienen todavía material validado propio.

## El plano lo firmas tú

Tu agente arma la planilla con tus marcas y longitudes; las longitudes de anclaje y traslape las define y firma el responsable.

**De Design Modeling Academy:** [Test de Nivel BIM, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-test-nivel-bim-form): ¿ya estás listo para sacar cantidades del modelo? Y el curso [Desarrollo de Planos Estructurales con Metodología BIM](https://designmodelingacademy.com/es/curso/revit-planos), con planillas de acero.
