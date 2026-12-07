---
id: cuantias-aci-nec
titulo: Cuantías de acero: el 1 % y el 8 % del ACI, el 3 % de la NEC
bloque: calculo
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: Cuantía mínima y máxima de columnas, mínimo de vigas, máximo en pórticos especiales y retracción y temperatura en losas, con el artículo de cada una y cómo declararlas en la memoria.
etiquetas: cuantía, columnas, vigas, losas, ACI 318-19, NEC-SE-HM, acero longitudinal, pórticos especiales, retracción y temperatura
recurso: Plantilla de memoria de cálculo verificable, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form
---

# Cuantías de acero: ACI 318-19 y NEC-SE-HM

## Cuándo usarla

- Vas a dar por buena una columna que el programa aprobó.
- Diseñas con ACI y te revisan con la NEC (o al revés).
- Vas a escribir la sección de verificaciones de la memoria.

Cuantía longitudinal = área de acero ÷ área bruta de la sección, en %. Una columna de 40 × 40 cm tiene 1.600 cm²: con 16 cm² está en 1 %.

## Los límites, con su artículo

| Elemento | ACI 318-19 | NEC-SE-HM |
|---|---|---|
| Columna, mínimo | 1 % (10.6.1.1) | 1 % |
| Columna, máximo | 8 % (10.6.1.1); 6 % en pórticos especiales (18.7.4.1) | **3 %** |
| Viga, mínimo | el mayor de 0,25√f'c/fy y 1,4/fy (9.6.1.2) | — |
| Viga, máximo en pórticos especiales | 2,5 % (18.6.3.1) | — |
| Losa, retracción y temperatura | 0,0018 del área bruta (24.4.3.2) | — |

Con fy = 420 MPa y f'c hasta 31 MPa, en vigas manda 1,4/fy ≈ 0,33 %.

## Método paso a paso

1. **Fija con qué norma diseñas y con cuál te revisan.**
2. **Calcula la cuantía real de cada tipo de columna** con las varillas del plano, no con el acero requerido.
3. **Compárala con el límite de la norma con la que te revisan.**
4. **Si la sección pide más acero del permitido,** no fuerces el límite: agranda la sección, sube f'c o revisa el modelo antes de aceptar esa demanda.
5. **Decláralo en la memoria** en tres líneas: norma de diseño y de revisión; cuantía de cada tipo de columna con su sección y su área de acero; el límite y el artículo de donde sale.

### Ejemplo (columna de 40 × 40 cm)
- 1 % = 16 cm²: cumple las dos. 8 Ø16 mm = 16,1 cm².
- 3 % = 48 cm²: cumple las dos (máximo NEC).
- 4 % = 64 cm²: cumple ACI, no cumple NEC.
- 12 Ø25 mm = 58,9 cm² = 3,7 %: dentro del ACI, fuera de la NEC. Es la columna que vuelve.

## Qué revisar antes de entregar

- [ ] Cuantía de cada tipo de columna dentro del máximo de la norma de revisión.
- [ ] En pórticos especiales, 6 % (columnas) y 2,5 % (vigas) del ACI.
- [ ] Mínimo de vigas y de retracción y temperatura en losas.
- [ ] La memoria dice norma y artículo de cada límite.

## Errores frecuentes

- Que el programa esté configurado con ACI y nadie mire el 3 % de la NEC: el programa no marca error porque para su norma no lo hay.
- «Más acero es más seguro»: con 4 % el armado cuesta colocarlo y vibrarlo, y los traslapes se amontonan.
- Citar 8 % sin decir de qué norma.

## Fuentes y qué falta confirmar

Artículo «Cuantía de acero en columnas: el 1 % del ACI y el 3 % de la NEC» y carrusel de cuantías de Design Modeling Academy (diciembre de 2026). 🔶 **Para Gabriel:** está en la lista de datos técnicos que revisa antes de publicar (regla 0): artículos del ACI 318-19 y el 3 % de la NEC-SE-HM con la norma en mano. Revisa la versión vigente de la norma de tu proyecto.

## El cálculo lo firmas tú

Tu agente puede calcular cuantías y comparar con los límites que le des; la norma aplicable y la verificación final son responsabilidad de quien firma.

**De Design Modeling Academy:** [Plantilla de memoria de cálculo verificable, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-memoria-calculo-form).
