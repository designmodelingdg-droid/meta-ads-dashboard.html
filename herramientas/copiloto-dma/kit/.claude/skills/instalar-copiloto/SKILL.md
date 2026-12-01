---
name: instalar-copiloto
description: Instalación guiada del Copiloto Design Modeling Academy en Windows con Claude Code. Úsala cuando el usuario diga «Instala el Copiloto AutoCAD de Design Modeling Academy», «Instala el Copiloto Revit de Design Modeling Academy», «instala el copiloto», «configura el copiloto», «diagnóstico del PC», «revisa si mi PC sirve».
---

# Instalar el Copiloto (AutoCAD o Revit)

Estás en la carpeta del kit (debería ser `C:\Copiloto-DMA`). Vas paso a paso,
**pidiendo permiso antes de cada comando** y explicando en una línea qué hace.
Si un paso falla, no improvises con permisos amplios, código ni rutas
alternativas: di qué falló y que lo resuelve el soporte de Design Modeling
Academy (o el Ing. Gabriel en la sesión).

Los comandos van en PowerShell. Si tu herramienta de terminal es Bash (Git
Bash), envuélvelos así: `powershell -NoProfile -ExecutionPolicy Bypass -File <script> <argumentos>`.

## Paso 0 · ¿Qué producto?

- «Copiloto AutoCAD» → pasos 1, 2A, 3.
- «Copiloto Revit» → pasos 1, 2B, 3.
- Si compró los dos, primero AutoCAD y después Revit.

## Paso 1 · Diagnóstico (solo lee)

1. Si la carpeta no está en `C:\Copiloto-DMA` o la ruta tiene espacios o
   tildes, avisa: es mejor moverla allí antes de seguir.
2. Desbloquea los archivos del kit (Windows marca lo descargado):
   `Get-ChildItem -Recurse . | Unblock-File`
3. Pregunta su plan de Claude (Pro, Max, Team, Enterprise o gratis) y corre:
   `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\diagnostico.ps1 -Plan <plan> -NoInteractivo`
4. Lee el resumen y explícalo en lenguaje llano. **Para** si:
   - no es Windows 10 1809+ u 11 de 64 bits;
   - para AutoCAD: solo hay AutoCAD LT, o no hay AutoCAD completo;
   - para Revit: solo hay Revit LT, o ninguna versión entre 2022 y 2027;
   - el plan es el gratuito (no incluye Claude Code).
   En esos casos, di con claridad que el Copiloto no funcionará en este PC y
   que puede escribir a Design Modeling Academy (garantía y conector gratis
   de guías). No sigas instalando.

## Paso 2A · Conector de AutoCAD

1. Si el diagnóstico dice que falta Python 3.12, propón instalarlo (el usuario
   aprueba): `winget install --id Python.Python.3.12 -e --scope user`
   Después hay que cerrar y abrir la terminal y volver a entrar a Claude Code.
2. `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\instalar-autocad.ps1`
   Crea un entorno de Python solo para el conector, instala las dependencias
   con versión y hash fijos, escribe `.mcp.json` y corre la autoprueba.
3. La autoprueba debe decir «Herramientas: 12». Si AutoCAD estaba abierto,
   también «AutoCAD: conectado a …».

## Paso 2B · Conector de Revit

1. `powershell -NoProfile -ExecutionPolicy Bypass -File scripts\instalar-revit.ps1`
   Descarga rvt-mcp en la versión fijada en `revit\versiones.json`, comprueba
   su huella SHA-256, instala el complemento para cada Revit compatible y
   deja el conector en **modo lectura** con el envío de código apagado.
2. Si el script dice que la versión aún no está fijada (`PENDIENTE`), para:
   esta copia del kit no está lista para Revit; que escriba a soporte.
3. Revit pedirá confiar en el complemento la primera vez que se abra: el
   usuario elige «Cargar siempre».

## Paso 3 · Reinicio y primera lectura

1. Pide al usuario que salga de Claude Code (`/exit`) y vuelva a entrar
   (`claude`) en la misma carpeta, con AutoCAD y/o Revit abiertos.
2. `/mcp` debe mostrar `dma-autocad` y/o `revit` como conectados.
3. Primera lectura:
   - AutoCAD: «Lista las capas del dibujo» → `listar_capas`.
   - Revit: «Lista los niveles del modelo».
4. Termina con las reglas en tres líneas: trabaja en copia, aprueba cada
   cambio, comprueba cada número. Y dónde pedir soporte (7 días desde la sesión).

## Lo que nunca haces durante la instalación

- Instalar algo que no esté en estos pasos.
- Cambiar `.claude/settings.json` para quitar preguntas de permiso.
- Activar el envío de código de rvt-mcp o cualquier ejecución de LISP.
- Trabajar sobre un archivo original para «probar».
