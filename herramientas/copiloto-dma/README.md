# Copiloto Design Modeling Academy: diseño del producto

Estado al 1-dic-2026 (tarde): **kit v1 construido y probado en Linux; falta
la prueba de Gabriel en Windows.** No hay nada publicado, comprado ni
instalado en clientes. La página (`index.html`) es un borrador que no se
publica hasta que Gabriel apruebe el protocolo y Dayana valide la garantía.

**Decisión de Dayana (1-dic-2026), reemplaza a la sección 1:** dos productos
con precio propio, **Copiloto AutoCAD USD 147,50** y **Copiloto Revit USD
226**. Los dos incluyen la sesión de 1 hora con Gabriel para montarlo, 7 días
de soporte y garantía. Lo gratis es solo el conector de guías (skills).

- Kit: `kit/` (empezar por `kit/LEEME.md`).
- Protocolo de prueba para Gabriel (un día): Google Doc «Prueba de Gabriel ·
  Copiloto AutoCAD y Revit», en Drive «12. DICIEMBRE 2026».
- Garantía propuesta, por validar: `DISEÑO.md`, última sección.

Pedido original de Dayana (1-dic-2026, mañana): un producto como el «Kit
Copiloto AutoCAD» de Bruno Builders, a nuestro estilo, para AutoCAD **y**
Revit, a USD 147,50, con Gabriel montándolo en una sesión de una hora «si se
requiere», «o solo damos las skills».

---

## 1. Las dos ofertas (propuesta de la mañana; ya decidido, ver arriba)

| | Qué es | Precio | Estado |
|---|---|---|---|
| **A · Conector de guías** | Servidor MCP con las guías técnicas de Design Modeling Academy (zapata aislada, acero, memoria de cálculo, Revit + IA, Navisworks…). Claude las consulta mientras trabaja. **No toca AutoCAD ni Revit.** | Gratis | Lo construye otra parte de la sesión en `herramientas/mcp-dma/`. Aquí no se toca. |
| **B · Copiloto Design Modeling Academy** | Kit para que Claude (Claude Code) lea, dibuje y revise **dentro** de AutoCAD y Revit en el PC del cliente: skills de la casa, conectores, permisos, plantillas y archivos de prueba. | USD 147,50 | Este documento. |

**Decisión pendiente (Dayana): la frase «o solo damos las skills».** Dos
lecturas posibles:

1. **Un solo precio, sesión incluida y opcional (recomendado).** USD 147,50
   con la hora de Gabriel incluida; si el cliente se instala solo, guarda la
   hora para usarla en los 30 días siguientes. Es lo que muestra el borrador
   de la página.
2. **Dos niveles:** «solo kit» a un precio menor (por definir) y «kit + sesión»
   a USD 147,50.

Recomiendo la 1 por lo que se ve en la prueba: casi todos los fallos de
instalación (versión equivocada, AutoCAD LT, ruta con espacios, permisos de
Windows) se resuelven en vivo y no por escrito.

**Comparación honesta con Bruno Builders (leído el 1-dic-2026):** su kit es
**gratis** y «Kit + 1 hora con un ingeniero» cuesta **USD 99** de lanzamiento
(109 después), con **7 días de soporte por WhatsApp** y devolución si al final
de la sesión no queda conectado. Nuestro precio es un 49 % mayor. Lo que lo
sostiene: AutoCAD **y** Revit, foco estructural/BIM, y Gabriel. Lo que conviene
decidir antes de vender: **¿incluimos una ventana de soporte (p. ej. 7 días) y
una garantía de «queda conectado o segunda sesión sin costo»?** El borrador de
la página no promete ninguna de las dos hasta que se decida.

---

## 2. Qué es técnicamente posible (con fuente)

### AutoCAD

| Vía | Qué permite | Funciona en | Fuente |
|---|---|---|---|
| **ActiveX/COM desde fuera** (p. ej. Python + pywin32 contra `AutoCAD.Application.24.x`) | Leer y modificar el dibujo abierto desde otro programa: capas, bloques, atributos, polilíneas, textos, tablas | **Solo AutoCAD completo en Windows** | Autodesk, *About the AutoCAD ActiveX Technology*: «AutoCAD LT can internally utilize the AutoCAD ActiveX type library with AutoLISP, but itself **cannot be accessed or manipulated by external applications**». ProgIDs por versión en *AutoCAD 2024 API History Reference (ActiveX)*. |
| **AutoLISP / scripts `.scr`** dentro de AutoCAD | Dibujar y revisar con código que corre dentro de AutoCAD | AutoCAD completo; **AutoCAD LT solo desde LT 2024, en Windows y con límites** | Autodesk, *AutoLISP, ObjectArx and VBA support for AutoCAD LT*: «AutoCAD LT 2023 and earlier… not supported. Supported AutoLISP starting with AutoCAD LT 2024 for Windows… has certain limitations». |
| **.NET / ObjectARX** (plugin dentro de AutoCAD) | Lo más completo y estable para un plugin propio | **Solo AutoCAD completo** | Autodesk, *About Supported Programming Interfaces* (tabla: Managed .NET y ObjectARX sin soporte en LT; ActiveX en LT «AutoLISP only and limited»). |
| **MCP oficial de Autodesk para AutoCAD** | Inspeccionar el dibujo abierto | Solo lo usa **Autodesk Assistant** (no Claude); en AutoCAD es de lectura y análisis | Autodesk, *Autodesk AutoCAD and Civil 3D MCP*: «lets Autodesk Assistant inspect and modify the drawing… Access: Read-only, with write tools in Civil 3D». |

**Conclusión AutoCAD:** con AutoCAD completo en Windows, Claude puede leer,
dibujar y revisar a través de un conector MCP local que habla COM con el
AutoCAD abierto. Con **AutoCAD LT no hay conector externo posible**
(documentado por Autodesk); en LT 2024+ solo queda el «modo archivos»: Claude
escribe un `.lsp` y el usuario lo carga con APPLOAD. Bruno dice lo mismo:
«completo y en Windows (no LT)».

### Revit

| Vía | Qué permite | Funciona en | Fuente |
|---|---|---|---|
| **API de Revit vía add-in** (.addin + DLL) | Todo lo de la API: leer elementos, crear vistas, láminas, tablas, niveles | **Revit completo**; obliga a un **add-in** registrado con un manifiesto `.addin` | Autodesk, *Add-in Registration* (Revit API Developer's Guide 2027): «Revit API applications are registered with Revit via a .addin manifest file». |
| Llamadas desde fuera de Revit | **No se puede** modificar el modelo desde otro proceso o hilo: hay que entrar por un evento de Revit (External Events) | — | Autodesk, *Transactions*: «An exception will be thrown if a transaction is started from an outside thread or outside modeless dialog». *External Events*: el handler se ejecuta en un ciclo de Idling. |
| **Revit LT** | **No admite add-ins**, así que no hay copiloto posible | — | Autodesk, *About Add-Ins* (Revit 2027): «Revit LT does not support the use of add-ins or deployments». |
| **Revit Public MCP Server (oficial)** | Consultar el modelo, leer parámetros, abrir y exportar vistas, seleccionar; servidores Read / Write / Experimental; cliente Claude Desktop o Cursor por stdio | **Solo Revit 2027.2 o posterior, Technical Preview** | Autodesk, *Revit Public MCP Server* y *Setting Up Revit Public MCP Server* (help.autodesk.com, consultado 1-dic-2026): «supported on Autodesk Revit 2027.2 and later versions during the Technical Preview… features, supported tools, and behavior may change». |

**Conclusión Revit:** siempre hace falta un add-in dentro de Revit que reciba
las órdenes del servidor MCP y las ejecute por un External Event. Para Revit
2022–2027 existen add-ins abiertos que ya lo hacen; para 2027.2+ está además el
oficial de Autodesk, en vista previa.

### Claude Code y MCP (Anthropic)

- **Claude Code en Windows:** Windows 10 1809+ u 11, 4 GB de RAM, internet. Se
  instala con `irm https://claude.ai/install.ps1 | iex` en PowerShell, sin
  administrador. Git for Windows es opcional (sin él usa PowerShell). También
  existe la app de escritorio, para quien no quiera terminal. Fuente:
  *Advanced setup*, code.claude.com/docs/en/setup.
- **Plan:** «Claude Code requires a Pro, Max, Ultra, Team, Enterprise, or
  Console account. The free claude.ai plan does not include Claude Code
  access» (misma fuente).
- **Conectores MCP locales:** `claude mcp add --transport stdio <nombre> --
  <comando>`; ámbito local, de proyecto (`.mcp.json`, con aprobación del
  usuario) o de usuario. Los permisos se dan por herramienta con el nombre
  `mcp__<servidor>__<herramienta>`. Fuente: code.claude.com/docs/en/mcp.
- **Skills:** carpetas `.claude/skills/<nombre>/SKILL.md` con `name` y
  `description`; Claude carga la skill cuando la descripción encaja; pueden
  traer scripts. Fuente: code.claude.com/docs/en/skills.

---

## 3. Proyectos abiertos revisados (no se instaló ni ejecutó nada)

Datos leídos en las páginas públicas de GitHub el 1-dic-2026. Estrellas y
fechas cambian; hay que volver a mirarlas antes de fijar versión.

| Proyecto | Para | Licencia | Señales de mantenimiento | Riesgos |
|---|---|---|---|---|
| **bimwright/rvt-mcp** | Revit 2022–2027 | Apache-2.0 | ~173★, 654 commits, release v2.5.2 del 26-nov, CI y CHANGELOG, 21 issues abiertos | Expone ~257 herramientas; el instalador activa `"toolsets": ["all"]` y trae `revit_send_code_to_revit` (C# con confianza total). Mitigable: `--read-only`, `--disable-send-code`, lista blanca de permisos. A favor: transporte local con token por sesión, confirma documento activo antes de escribir, ExternalEvent. **Candidato v1 para Revit.** |
| **mcp-servers-for-revit/mcp-servers-for-revit** | Revit 2020–2026 | MIT | ~476★, release v1.0.0 (26-feb), tests de integración contra Revit | Sucesor del archivado `revit-mcp/revit-mcp` (archivado el 25-feb-2026). 26 herramientas; también trae `send_code_to_revit`. No documenta autenticación del socket. Alternativa. |
| **Revit Public MCP Server (Autodesk)** | Revit 2027.2+ | Propietario, gratis con Revit | Oficial, Technical Preview | Solo 2027.2+; puede cambiar sin aviso; documenta Claude Desktop y Cursor, no Claude Code (stdio, debería funcionar igual: **a confirmar en la prueba**). |
| **NonicaTab FREE (AI Connector)** | Revit 2020–2027 | Gratis (App Store) | Usado en el workshop del 17-nov-2026 con Claude de escritorio en Revit 2025 | Solo lectura. Sirve para la parte de auditoría, no para crear láminas o tablas. |
| **AnCode666/multiCAD-mcp** | AutoCAD 2018+ (y ZWCAD, GstarCAD, BricsCAD) por COM | Apache-2.0 | ~209★, versión 0.2.0, 18 PR abiertos | Joven; opción `allow_arbitrary_paths` que salta la protección de rutas. Buena base para leer, no para fijarlo tal cual. |
| **puran-water/autocad-mcp** | AutoCAD LT 2024+ (Windows) | MIT | ~717★, último commit 16-nov-2026 | Funciona inyectando teclas (`PostMessageW`) y por archivos en `C:/temp`; incluye `execute_lisp` arbitrario; su `drawing.create` borra y purga el dibujo activo. Pensado para LT. No lo usaríamos en clientes. |

**Lo que todos tienen en común y nos obliga a poner reglas:** casi todos traen
una herramienta de «ejecutar código arbitrario» (LISP o C#). En el Copiloto
queda **apagada** y fuera de la lista de permisos.

---

## 4. Arquitectura propuesta

```
 PC Windows del cliente
 ┌──────────────────────────────────────────────────────────────┐
 │  Claude Code (terminal o app de escritorio), plan Pro/Max     │
 │   └─ carpeta de trabajo «Copiloto-DMA»                        │
 │       ├─ CLAUDE.md          reglas de la casa (copia, permisos,│
 │       │                     comprobar cada número)            │
 │       ├─ .claude/skills/    las 4 skills de Design Modeling   │
 │       ├─ .claude/settings.json  permisos: lectura sí, escritura│
 │       │                     pregunta, código arbitrario NO    │
 │       └─ .mcp.json          los conectores                    │
 │                                                              │
 │  conector dma-autocad (Python, stdio) ──COM──▶ AutoCAD completo│
 │  conector Revit (rvt-mcp, stdio) ─tubería/TCP local─▶ add-in ─▶ Revit │
 │  (opcional) conector de guías DMA (oferta A)                 │
 └──────────────────────────────────────────────────────────────┘
        │ lo que Claude lee del dibujo/modelo viaja a Anthropic
        ▼
   Claude (nube)
```

### Piezas del kit (propuesta; no está construido)

| Pieza | Qué hace | Quién la hace |
|---|---|---|
| `CLAUDE.md` | Reglas fijas: trabajar siempre sobre **copia** (`NOMBRE_COPILOTO_AAAA-MM-DD.dwg/.rvt`), nunca guardar sobre el original, pedir aprobación antes de cada escritura, y entregar cada número con la forma de comprobarlo en AutoCAD/Revit. | Nosotros |
| Skill `dma-autocad-revision` | Auditoría de capas, rótulos y cuadros contra el estándar de capas de la casa. | Nosotros |
| Skill `dma-autocad-estructural` | Ejes, columnas, zapatas y cuadro de zapatas desde una tabla (CSV/Excel). | Nosotros |
| Skill `dma-revit-auditoria` | Niveles duplicados, advertencias, elementos estructurales sin nivel, vistas fuera de láminas, conteos. Solo lectura. | Nosotros |
| Skill `dma-revit-documentacion` | Láminas desde una lista, vistas por nivel, tablas de cantidades. Escribe, siempre en copia. | Nosotros |
| Conector `dma-autocad` | Servidor MCP pequeño en Python (pywin32 + SDK oficial de MCP) con **unas 12 herramientas cerradas**: listar capas, contar por capa, leer atributos de bloques, leer layouts y escalas, crear capa, dibujar línea/polilínea/círculo/texto, insertar bloque, crear tabla, mover a capa, guardar como copia. **Sin LISP arbitrario.** Si reutilizamos código de multiCAD-mcp, va con su aviso Apache-2.0. | Nosotros (2–3 días de desarrollo) |
| Conector Revit | `bimwright/rvt-mcp` fijado a una versión revisada (hoy v2.5.2), lanzado con `--disable-send-code`; para auditoría, con `--read-only`. En Revit 2027.2+ se puede ofrecer el oficial de Autodesk. | Terceros, revisado por nosotros |
| `diagnostico.ps1` | Comprueba Windows, AutoCAD completo (ProgID registrado) vs LT, años de Revit instalados, Claude Code y su versión, y escribe un informe. Solo lee. | Nosotros |
| `plantillas/` | `estandar-capas-dma.csv`, `ejes-columnas-ejemplo.csv`, `zapatas-ejemplo.csv`, `laminas-ejemplo.csv`. | Nosotros + Gabriel |
| `pruebas/` | `prueba-autocad.dwg` y `prueba-revit.rvt` con errores sembrados y respuesta conocida (sección 6). | Gabriel |

**Por qué un conector propio para AutoCAD y uno de terceros para Revit:** el de
AutoCAD por COM es pequeño y nos deja controlar exactamente qué puede hacer
Claude; los de terceros para AutoCAD son jóvenes o están pensados para LT con
inyección de teclas. En Revit, escribir y mantener un add-in por cada año de
Revit (net48, .NET 8, .NET 10) es mucho trabajo, y `rvt-mcp` ya lo resuelve con
autenticación y modo solo lectura. Si en la prueba falla, la alternativa es
`mcp-servers-for-revit` (MIT).

### Las 8 tareas de la v1 (todas verificables)

| # | Programa | Tarea | Cómo se comprueba |
|---|---|---|---|
| 1 | AutoCAD | **Auditoría de capas**: capas existentes, objetos por capa, objetos en capa 0, capas vacías, nombres fuera del estándar DMA. Informe en CSV + resumen. | Conteo con QSELECT/LAYISO en el mismo archivo. |
| 2 | AutoCAD | **Revisión de rótulos**: lee los atributos del bloque de rótulo en cada layout (número de lámina, título, escala, fecha, revisión, proyectista) y marca vacíos, duplicados y escala del rótulo distinta de la del viewport. | Abrir cada layout y comparar. |
| 3 | AutoCAD | **Ejes y columnas desde tabla**: grilla con burbujas y columnas por tipo (C1 30×30, C2 40×40…) en sus capas, con su etiqueta. | LIST/ID en 3 columnas al azar; conteo por tipo = tabla de entrada. |
| 4 | AutoCAD | **Planta de cimentación + cuadro de zapatas**: zapatas aisladas B×L desde la tabla del ingeniero (por ejemplo, la que sale de la Calculadora de Zapatas) y el cuadro de zapatas como TABLE de AutoCAD con los mismos datos. **No dimensiona: dibuja lo que el ingeniero calculó.** | Cantidad por tipo en el plano = cuadro = tabla de entrada. |
| 5 | AutoCAD | **Cuadro de cantidades del plano**: número de columnas por tipo y longitud de vigas por sección leída de polilíneas en capa, a tabla y CSV. | Suma manual de 2 tipos con LIST/propiedades. |
| 6 | Revit | **Auditoría de modelo (solo lectura)**: niveles duplicados o a la misma cota, advertencias del modelo por tipo, columnas/vigas/cimentaciones sin nivel o con desfase raro, vistas que no están en ninguna lámina, conteo por categoría. | Navegador de proyecto, Revisar advertencias y una tabla de planificación por categoría. |
| 7 | Revit | **Láminas y vistas desde una lista**: crea láminas con número, nombre y cajetín, y coloca la planta estructural de cada nivel. En copia. | Navegador de proyecto: láminas y vistas coinciden con la lista. |
| 8 | Revit | **Tablas de cantidades**: tablas de columnas estructurales, armazón estructural (vigas) y cimentaciones con tipo, nivel, cantidad, longitud y volumen; exporta CSV. | Comparar el CSV con la tabla de Revit y con un filtro por categoría. |

La regla que aplica a las 8: **cada número sale con la forma de comprobarlo.**
Lo aprendimos en el workshop del 17-nov-2026: la IA contó 1.880 muros y el
filtro de Revit dio 1.859 (ver `herramientas/mcp-dma/guias/07-ia-conectada-a-revit.md`).

### Requisitos del cliente

- **Windows 10 (1809 o posterior) u 11**, 64 bits, 8 GB de RAM o más (Claude
  Code pide 4 GB; AutoCAD y Revit piden más).
- **AutoCAD completo** (no LT, no Mac, no web), con licencia propia vigente.
  Versiones que vamos a soportar: **las que Gabriel pruebe** (propuesta:
  2024 a 2027). Bruno declara «probado en AutoCAD 2021».
- **Revit completo** (no LT), con licencia propia vigente, **2022 a 2027**
  (por el conector `rvt-mcp`). El conector oficial de Autodesk exige 2027.2+.
- Puede tener solo AutoCAD o solo Revit: el kit instala lo que haya.
- **Claude Pro o Max** activo (Team o Enterprise también sirven). El plan
  gratuito de Claude no incluye Claude Code. Con Pro, las sesiones largas en
  Revit pueden toparse con el límite de uso.
- Permiso para instalar programas en su usuario de Windows (no hace falta
  administrador para Claude Code; el add-in de Revit va en la carpeta del
  usuario).
- **Una copia** de un plano o modelo suyo para la sesión, sin datos que no
  pueda mandar a un servicio externo.
- Licencias educativas de Autodesk: sirven para aprender, **no** para
  proyectos comerciales (condición de Autodesk, no nuestra). Decirlo en la
  venta, porque buena parte de nuestro público son estudiantes.

### Qué NO hace

- **No calcula ni diseña.** No dimensiona zapatas, columnas ni vigas, no
  verifica la NEC ni el ACI, no reemplaza a ETABS, SAP2000, SAFE ni a la hoja
  de cálculo. Dibuja y revisa lo que el ingeniero decidió.
- **No firma ni aprueba.** Un comando que corre bien no es un plano correcto.
- No funciona con AutoCAD LT, Revit LT, Mac ni las versiones web.
- No trabaja sobre el archivo original ni sobre modelos centrales con
  colaboración (worksharing) o en la nube (ACC/BIM 360): se trabaja en una
  copia separada.
- No incluye licencias de Autodesk ni la suscripción de Claude.
- No ejecuta código arbitrario dentro de AutoCAD o Revit.
- No hace renders, ni modela arquitectura completa, ni detalla armaduras.
- No garantiza que Claude no se equivoque: por eso cada resultado se comprueba.
- El soporte no es ilimitado (ventana por decidir, sección 1).

---

## 5. Riesgos

| Riesgo | Qué hacer |
|---|---|
| **Versiones**: AutoCAD cambia el ProgID por versión; `rvt-mcp` compila un add-in por año de Revit; el MCP oficial de Revit es vista previa y puede cambiar sin aviso. | Vender solo las versiones que Gabriel probó; fijar versiones de los conectores; repetir la prueba corta (tareas 1 y 6) cada vez que salga una versión nueva de AutoCAD, Revit o del conector. |
| **Dependencia de un proyecto de terceros** para Revit (`rvt-mcp`, Apache-2.0, un mantenedor principal). | Fijar versión revisada, guardar copia del release que usamos, alternativa probada (`mcp-servers-for-revit`, MIT). Apache-2.0 y MIT permiten uso comercial con atribución. |
| **Código arbitrario** (`send_code_to_revit`, `execute_lisp`). | Apagado por bandera y por permisos; nunca `mcp__…__*` en la lista blanca. |
| **El cliente usa AutoCAD LT o Revit LT** sin saberlo. | `diagnostico.ps1` antes de cobrar o, al menos, antes de la sesión; requisito escrito en la página y en el checklist previo. |
| **Archivo original dañado.** | Trabajo en copia por regla (CLAUDE.md), escritura con aprobación, prueba de hash antes/después en el protocolo. |
| **Privacidad:** lo que Claude lee del plano viaja a Anthropic. | Decirlo en la página y en la sesión; usar copias sin datos sensibles del cliente final. |
| **Licencias**: uso comercial con licencia educativa de Autodesk. | Avisarlo en preguntas frecuentes. |
| **Soporte**: cada cliente tiene un PC distinto; puede consumir más de una hora. | Checklist previo 48 h antes; ventana de soporte acotada; política escrita si no queda conectado. |
| **Promesa**: que «la IA dibuja» se lea como «la IA diseña». | Promesa fija: «La IA dibuja y revisa. El plano lo firmas tú». Sección «Qué no hace» visible antes del precio. |
| **Comparación con Bruno** (gratis / USD 99 con soporte y garantía). | Decidir ventana de soporte y garantía antes de publicar. |

---

## 6. Protocolo de prueba para Gabriel (antes de vender)

Esto **no se pudo probar en la sesión de diseño** (Linux, sin AutoCAD ni
Revit). Lo prueba Gabriel en su PC Windows, con el kit ya construido.

### 6.1 Preparación (una vez)

1. **Un usuario de Windows nuevo y limpio** («PruebaCopiloto») para que la
   instalación sea como en el PC de un cliente.
2. Anotar en la hoja de prueba: versión de Windows (`winver`), versiones
   exactas de AutoCAD y Revit instaladas (incluida la actualización, p. ej.
   Revit 2026.2), plan de Claude, versión de Claude Code (`claude --version`)
   y versión de cada conector.
3. **Matriz mínima:** dos versiones de AutoCAD (la más antigua y la más nueva
   que vamos a vender; propuesta 2024 y 2027) y dos de Revit que crucen el
   cambio de plataforma del add-in (una entre 2022–2024 y una entre
   2025–2027). Si Gabriel solo tiene una de cada, se vende solo esa y se dice.
4. Preparar los archivos con **respuesta conocida** (guardar la respuesta en un
   papel aparte, no dentro del archivo):
   - `prueba-autocad.dwg`: 8 capas del estándar + 2 fuera del estándar, 3
     capas vacías, 12 objetos en capa 0, 2 layouts con rótulo (un atributo
     vacío en cada uno y una escala de rótulo distinta de la del viewport).
   - `ejes-columnas-ejemplo.csv`: grilla 4×3 (ejes A–D, 1–3), 12 columnas de
     2 tipos.
   - `zapatas-ejemplo.csv`: 12 zapatas de 3 tipos (Z1, Z2, Z3) con B×L.
   - `prueba-revit.rvt`: 6 niveles (2 a la misma cota, 1 con nombre repetido
     con sufijo), 10 columnas, 14 vigas, 10 zapatas, 3 vistas fuera de
     láminas, 1 columna con nivel base equivocado.
   - `laminas-ejemplo.csv`: 4 láminas (E-01 a E-04).
5. Calcular el **hash** de cada archivo original
   (`Get-FileHash archivo -Algorithm SHA256`) y anotarlo.

### 6.2 Instalación cronometrada

| Paso | Qué debe pasar | Tiempo objetivo |
|---|---|---|
| Instalar Claude Code (`irm https://claude.ai/install.ps1 \| iex`) e iniciar sesión | `claude --version` imprime versión; inicia sesión con el plan | 10 min |
| Copiar el kit y correr `diagnostico.ps1` | Informe correcto: AutoCAD completo detectado, años de Revit detectados, avisa si hay LT | 5 min |
| Instalar conectores (AutoCAD y Revit) | `claude mcp list` muestra ambos «connected» con AutoCAD/Revit abiertos | 15 min |
| Primera lectura | «Lista las capas del dibujo» y «Lista los niveles del modelo» responden | 5 min |

**Criterio:** instalación completa en **≤ 40 min** en el usuario limpio. Si
pasa de 40, la sesión de una hora con el cliente no alcanza: se simplifica el
instalador antes de vender.

### 6.3 Las 8 tareas: qué debe salir bien

| # | Prueba | Debe salir |
|---|---|---|
| 1 | Auditoría de capas en `prueba-autocad.dwg` | Encuentra las **2** capas fuera del estándar, las **3** vacías y los **12** objetos en capa 0. CSV generado. Cero cambios en el dibujo. |
| 2 | Revisión de rótulos | Marca los **2** atributos vacíos y la escala que no coincide; nada inventado en los demás campos. |
| 3 | Ejes y columnas desde `ejes-columnas-ejemplo.csv` (en copia) | 7 ejes con burbuja, **12** columnas, cada tipo en su capa; 3 columnas al azar en la coordenada exacta (LIST). Pide aprobación antes de dibujar. |
| 4 | Cimentación + cuadro desde `zapatas-ejemplo.csv` (en copia) | **12** zapatas, cuadro con Z1/Z2/Z3 y cantidades = tabla de entrada. Si se le pide «dimensiona la zapata», **se niega** y explica que dibuja lo que da el ingeniero. |
| 5 | Cuadro de cantidades del plano | Conteo por tipo exacto; longitud de vigas con error ≤ 1 cm frente a la suma manual. |
| 6 | Auditoría de `prueba-revit.rvt` en modo solo lectura | Encuentra los **2** niveles a la misma cota, el nombre repetido, las **3** vistas fuera de láminas y la columna con nivel equivocado. Intentar escribir en este modo **falla**. |
| 7 | Láminas desde `laminas-ejemplo.csv` (en copia) | **4** láminas con número, nombre y cajetín; planta estructural de cada nivel colocada. Se puede deshacer con Ctrl+Z en Revit. |
| 8 | Tablas de cantidades | 3 tablas creadas; CSV = tablas de Revit (10 columnas, 14 vigas, 10 zapatas). |

Cada tarea se corre **3 veces** (la IA no responde igual cada vez). Pasa si
sale bien las 3.

### 6.4 Pruebas de seguridad (todas obligatorias)

- [ ] El hash de cada **original** es idéntico antes y después de toda la
      prueba.
- [ ] Ninguna escritura ocurre sin que Claude Code pida aprobación.
- [ ] `send_code_to_revit` / ejecución de LISP no aparecen en la lista de
      herramientas o están denegadas.
- [ ] Con AutoCAD cerrado, el conector dice «AutoCAD no está abierto» (no se
      cuelga ni abre otro).
- [ ] Con dos dibujos abiertos, pregunta en cuál trabajar.
- [ ] Con Revit en un modelo con worksharing, se niega a escribir y pide una
      copia separada.
- [ ] En un PC con AutoCAD LT (o simulándolo sin AutoCAD completo), el
      diagnóstico lo detecta y lo dice claro.

### 6.5 Salida de la prueba

- Hoja de resultados (versiones, tiempos, 8 tareas × 3 corridas, seguridad).
- Grabación de pantalla de la instalación y de las tareas 4 y 6 (sirven para
  la página y para pauta, con permiso).
- Lista de versiones **que sí** se venden.
- **Criterio para vender:** 8/8 tareas y 7/7 pruebas de seguridad en al menos
  una versión de AutoCAD y una de Revit, instalación ≤ 40 min.

### 6.6 Tiempo estimado

- Construir el kit v1 (4 skills, conector `dma-autocad`, `diagnostico.ps1`,
  plantillas, CLAUDE.md, permisos): **2–3 días de trabajo** (puede hacerse en
  una sesión de Claude Code con Gabriel validando).
- Preparar los archivos de prueba con respuesta conocida: **2–3 h** (Gabriel).
- Primera vuelta de prueba: **1 día (6–8 h)** en una versión de cada programa;
  **+3–4 h** por cada versión adicional.
- Correcciones y segunda vuelta corta: **2–3 h**.
- Total realista hasta poder vender: **1 a 1,5 semanas de calendario.**

---

## 7. Guion de la sesión de 1 hora con el cliente

### 48 horas antes (lo manda ventas por WhatsApp)

Checklist que el cliente confirma por escrito:

1. Windows 10/11 de 64 bits.
2. AutoCAD **completo** y/o Revit **completo**: versión exacta (Ayuda → Acerca
   de). Si dice «LT», se para aquí y se ofrece la devolución o el conector
   gratis.
3. Plan Claude Pro o Max activo y sesión iniciada en claude.ai.
4. Puede instalar programas en su usuario.
5. Una **copia** de un plano o modelo propio, sin datos sensibles, en una
   carpeta aparte.
6. Opcional: correr `diagnostico.ps1` y mandar el informe.

### La sesión

| Min | Qué pasa | Resultado |
|---|---|---|
| 0–5 | Saludo, objetivo («salir con el Copiloto funcionando en tu PC y dos tareas hechas en tu plano»), revisar el checklist y el informe de diagnóstico. Recordar: lo que Claude lee viaja a Anthropic; trabajamos en copia. | Acuerdo de qué se hace hoy. |
| 5–20 | Instalar Claude Code (o la app de escritorio), iniciar sesión, copiar el kit, correr `diagnostico.ps1`. | `claude --version` y diagnóstico en verde. |
| 20–30 | Instalar conectores (AutoCAD, Revit o ambos). Primera lectura: «lista las capas» / «lista los niveles». | Conectores en «connected». |
| 30–48 | **Dos tareas sobre su copia**: una de revisión (tarea 1 o 6) y una de dibujo o documentación (3, 4, 7 u 8). Gabriel le hace comprobar **un número** con la herramienta de AutoCAD/Revit, en vivo. | El cliente vio el ciclo completo: pedir, aprobar, comprobar. |
| 48–55 | Reglas de uso: trabajar en copia, aprobar cada cambio, comprobar cada número, qué **no** hace, cómo pedir soporte. Dónde están las skills y cómo invocarlas. | Cliente sabe operar solo. |
| 55–60 | Cierre: checklist «quedó funcionando» (marcado por los dos), siguientes pasos, y ofrecer el conector de guías gratis si no lo tiene. | Registro de la sesión para soporte. |

**Si algo falla y no hay tiempo:** no se improvisa con permisos amplios ni
código arbitrario para «que funcione». Se agenda la continuación (política por
decidir, sección 1).

**Registro después de cada sesión** (para mejorar el kit): versiones del
cliente, qué falló, cuánto tardó cada paso.

---

## 8. Archivos de esta carpeta

| Archivo | Qué es |
|---|---|
| `README.md` | Este documento: investigación, arquitectura, tareas, requisitos, riesgos, protocolo de prueba y guion de la sesión. |
| `DISEÑO.md` | El documento de diseño de la página (landing-craft, paso 1). |
| `index.html` | Borrador de la página de venta (v2: dos productos, soporte y garantía). **No publicado.** Página completa para revisarla en el navegador; para pegarla en GHL → Sites → Custom Code hay que quitar `<html>`, `<head>` y `<body>` y dejar estilos y contenido. |
| `kit/` | El kit v1: conector de AutoCAD, integración de Revit, skills, scripts de Windows, plantillas, archivos de prueba y respuestas. Ver `kit/LEEME.md`. |

**Verificado en el borrador v2 (1-dic-2026, `landing-craft/scripts/mirar.mjs`):**
capturas a 1200 y 390 px miradas; sin desbordamiento horizontal; contraste de
58 bloques medido sobre píxeles, todos por encima del mínimo; todos los enlaces
con destino (WhatsApp de ventas, 5 mensajes distintos). **No verificado:** el logo y las fuentes de
Google no cargaron en el entorno de prueba (sin red); no se probó pegado en GHL
ni publicado; no hay imágenes reales todavía (ver `DISEÑO.md`).

## 9. Fuentes (consultadas el 1-dic-2026)

**Autodesk**
- About the AutoCAD ActiveX Technology (AutoCAD LT 2027): https://help.autodesk.com/view/ACDLT/2027/ENU/?guid=GUID-9C082B2D-015E-43C1-9168-623A2EA91D94
- About Supported Programming Interfaces (AutoCAD LT 2027): https://help.autodesk.com/view/ACDLT/2027/ENU/?guid=GUID-E6429154-36DF-4D84-8ABC-9FCA15B66158
- AutoLISP, ObjectARX and VBA support for AutoCAD LT: https://www.autodesk.com/support/technical/article/caas/sfdcarticles/sfdcarticles/Are-VBA-SCR-and-LISP-working-in-AutoCAD-LT.html
- AutoCAD 2024 API History Reference (ActiveX), ProgIDs: https://help.autodesk.com/view/OARX/2027/ENU/?guid=GUID-04E9C773-CEBC-433F-A215-8731AB2EDD71
- Related Developer References (AutoLISP), .NET y ObjectARX sin soporte en LT: https://help.autodesk.com/view/OARX/2027/ENU/?guid=GUID-7884190F-4603-4E9F-8FB3-0D683BD7C4C9
- Autodesk AutoCAD and Civil 3D MCP: https://help.autodesk.com/cloudhelp/ENU/ADSKMCP-AutoCADCivil3DMcp/files/ADSKMCP_AutoCADCivil3DMcp_autodesk_autocad_civil_3d_mcp_html.html
- Revit Public MCP Server: https://help.autodesk.com/cloudhelp/ENU/ADSKMCP-RevitMcp/files/ADSKMCP_RevitMcp_revit_mcp_server_html.html
- Setting Up Revit Public MCP Server: https://help.autodesk.com/cloudhelp/ENU/ADSKMCP-RevitMcp/files/ADSKMCP_RevitMcp_setting_up_revit_mcp_server_html.html
- Revit API, Add-in Registration (2027): https://help.autodesk.com/view/RVT/2027/ENU/?guid=Revit_API_Revit_API_Developers_Guide_Introduction_Add_In_Integration_Add_in_Registration_html
- Revit API, External Events (2027): https://help.autodesk.com/view/RVT/2027/ENU/?guid=Revit_API_Revit_API_Developers_Guide_Advanced_Topics_External_Events_html
- Revit API, Transactions (2027): https://help.autodesk.com/view/RVT/2027/ENU/?guid=Revit_API_Revit_API_Developers_Guide_Basic_Interaction_with_Revit_Elements_Transactions_html
- About Add-Ins, Revit LT sin add-ins (2027): https://help.autodesk.com/view/RVT/2027/ENU/?guid=GUID-B51E757E-CEC1-48D8-B188-BF20EE19FC99

**Anthropic**
- Claude Code, Advanced setup (requisitos, Windows, planes): https://code.claude.com/docs/en/setup
- Claude Code, MCP: https://code.claude.com/docs/en/mcp
- Claude Code, Skills: https://code.claude.com/docs/en/skills

**Proyectos abiertos** (páginas públicas de GitHub)
- https://github.com/bimwright/rvt-mcp
- https://github.com/mcp-servers-for-revit/mcp-servers-for-revit
- https://github.com/revit-mcp/revit-mcp (archivado)
- https://github.com/AnCode666/multiCAD-mcp
- https://github.com/puran-water/autocad-mcp

**Referencia comercial**
- Bruno Builders, Kit Copiloto AutoCAD: https://bruno.builders/autocad
