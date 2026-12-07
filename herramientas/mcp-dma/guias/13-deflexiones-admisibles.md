---
id: deflexiones-admisibles
titulo: Deflexiones admisibles: L/360, L/240, L/180 y cuál le toca a cada elemento
bloque: calculo
version: 1.0.0
fecha: 2026-12-01
estado: revision-gabriel
resumen: El límite depende del elemento, de lo que cuelga debajo y de si se calcula con carga viva o total. La tabla 1604.3 del IBC 2021, un ejemplo de 6 m y cómo declararlo.
etiquetas: deflexión, flecha, L/360, L/240, L/180, L/120, IBC 2021, correas, naves, entrepiso, cielo raso, servicio
recurso: Las 5 verificaciones en acero, gratis | https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form
---

# Deflexiones admisibles

## Cuándo usarla

- Vas a revisar vigas, viguetas o correas por servicio.
- Usas L/360 para todo «por seguridad».
- Vas a escribir los estados límite de servicio en la memoria.

## La tabla (IBC 2021, tabla 1604.3)

| Elemento | Carga viva | Carga total |
|---|---|---|
| Entrepiso | L/360 | L/240 |
| Cubierta con cielo raso de yeso o enlucido | L/360 | L/240 |
| Cubierta con otro cielo raso | L/240 | L/180 |
| Cubierta sin cielo raso | L/180 | L/120 |

Mientras más frágil es lo que depende del elemento, menos se le permite deformarse.

## Método paso a paso

1. **Arma la lista de elementos antes de abrir el programa:** vigas y viguetas de entrepiso; vigas y correas de cubierta con cielo de yeso; con otro cielo raso; correas sin cielo raso.
2. **Asigna a cada grupo su límite** con carga viva y con carga total.
3. **Revisa el perfil después,** no al revés.
4. **Confirma la fuente:** si tu proyecto se revisa con otra norma o el pliego del cliente fija límites, mandan esos.

### Ejemplo: luz de 6 m (6.000 mm)
L/360 = 16,7 mm · L/240 = 25,0 mm · L/180 = 33,3 mm · L/120 = 50,0 mm.
Una correa de nave sin cielo raso, con carga viva, admite 33,3 mm. Exigirle L/360 la obliga a 16,7 mm: la mitad. Con carga uniforme, la deflexión es inversamente proporcional a la inercia: la mitad de deflexión pide el doble de inercia, en cada correa de la nave.

## Qué revisar antes de entregar

- [ ] Cada grupo de elementos con su límite de carga viva y de carga total.
- [ ] La fuente del límite escrita (IBC, norma local o pliego).
- [ ] En la memoria, una tabla corta: elemento, límite con carga viva, límite con carga total, fuente.

## Errores frecuentes

- Correas de nave con L/360 «por seguridad»: encarece sin ganar nada.
- Viga de entrepiso revisada con L/180: vibra y fisura los acabados.
- Elegir el perfil primero y comprobar con el límite que uno recuerda.

## Fuentes y qué falta confirmar

Artículo «Deflexiones admisibles: L/360, L/240, L/180 y cuál le toca a cada elemento» de Design Modeling Academy (diciembre de 2026), que usa la tabla 1604.3 del IBC 2021. 🔶 **Para Gabriel:** está en la lista de datos técnicos que revisa (regla 0); confirmar la tabla con la norma en mano y si en Ecuador conviene citar un límite local además del IBC.

## El cálculo lo firmas tú

El límite que aplica lo decide quien firma, según la norma o el pliego del proyecto.

**De Design Modeling Academy:** [Las 5 verificaciones en acero, gratis](https://funnel.dgdesignmodeling.com/acceso-gratis-verificacion-acero-form): revisiones que el programa no resuelve solo.
