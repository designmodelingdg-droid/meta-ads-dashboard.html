# Instalar el Copiloto Design Modeling Academy (Windows)

Tiempo objetivo: **40 minutos o menos**, con la sesión del Ing. Gabriel.

## Lo que necesitas antes

- Windows 10 (1809 o posterior) u 11, de 64 bits.
- **AutoCAD completo** (no LT) para el Copiloto AutoCAD, y/o **Revit completo
  2022 a 2027** (no LT) para el Copiloto Revit, con tu licencia.
- Una cuenta de **Claude Pro o Max** (Team y Enterprise también sirven). El
  plan gratuito no incluye Claude Code.
- Internet y permiso para instalar programas en tu usuario (no hace falta
  administrador).
- Una **copia** de un plano o modelo tuyo, sin datos que no puedas compartir.

## 1. Claude Code (5 a 10 min)

Abre **PowerShell** (tecla Windows, escribe «PowerShell», Enter) y pega:

```powershell
irm https://claude.ai/install.ps1 | iex
```

Cierra PowerShell, ábrelo otra vez y comprueba:

```powershell
claude --version
```

(Instrucción oficial de Anthropic: code.claude.com/docs/en/setup. Si prefieres
no usar la terminal, existe la app de escritorio de Claude con Claude Code.)

## 2. El kit (2 min)

1. Descomprime `Copiloto-DMA.zip` en **`C:\Copiloto-DMA`** (sin espacios ni
   tildes en la ruta).
2. En PowerShell:

```powershell
cd C:\Copiloto-DMA
claude
```

La primera vez, Claude Code te pide iniciar sesión con tu cuenta de Claude y
confiar en la carpeta: acepta.

## 3. Pídeselo a Claude (15 a 25 min)

Escribe, tal cual:

> **Instala el Copiloto AutoCAD de Design Modeling Academy**

o

> **Instala el Copiloto Revit de Design Modeling Academy**

Claude sigue la skill `instalar-copiloto`: corre el diagnóstico del PC, instala
el conector, y te pide permiso antes de cada paso. Lee lo que te propone antes
de aceptar.

## 4. Reinicia y prueba (5 min)

Cuando Claude te lo diga: escribe `/exit`, vuelve a entrar con `claude` en la
misma carpeta, con AutoCAD o Revit abiertos, y pide:

- «Lista las capas del dibujo» (AutoCAD)
- «Lista los niveles del modelo» (Revit)

## Si algo falla

- **El diagnóstico dice LT, o no encuentra AutoCAD/Revit completo:** el
  Copiloto no funcionará en ese PC. Escríbenos: aplica la garantía.
- **«AutoCAD no está abierto»:** ábrelo con un dibujo y repite.
- **«AutoCAD está ocupado»:** pulsa Esc en AutoCAD y repite.
- Cualquier otra cosa: WhatsApp de soporte de Design Modeling Academy (7 días
  desde tu sesión). No cambies permisos ni instales nada que no esté aquí.

## Lo que se instala, para que sepas qué hay en tu PC

| Qué | Dónde | Para qué |
|---|---|---|
| Claude Code | tu usuario | el asistente |
| Python 3.12 (si no lo tenías) | tu usuario | el conector de AutoCAD |
| Entorno del conector | `C:\Copiloto-DMA\conectores\dma-autocad\.venv` | dependencias con versión y huella fijas |
| rvt-mcp (solo Revit) | `%LOCALAPPDATA%\CopilotoDMA\rvt-mcp\` y complemento de Revit | el conector de Revit |

Para desinstalar: borra `C:\Copiloto-DMA` y `%LOCALAPPDATA%\CopilotoDMA`. En
Revit, el complemento se quita borrando su archivo `.addin` de la carpeta
`Addins\<año>` de Revit (la ruta exacta que usa rvt-mcp se anota el día de la
prueba de Gabriel).
