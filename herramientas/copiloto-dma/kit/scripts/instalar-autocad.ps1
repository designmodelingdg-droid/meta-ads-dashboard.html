<#
  Instala el conector dma-autocad del Copiloto Design Modeling Academy.

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\instalar-autocad.ps1

  Qué hace (y nada más):
    1. Comprueba que hay AutoCAD completo (no LT) y Python 3.12.
    2. Crea un entorno de Python solo para el conector en
       conectores\dma-autocad\.venv (no toca el Python del sistema).
    3. Instala las dependencias con versión y huella SHA-256 fijas
       (requirements-windows.txt). Si una huella no coincide, pip se detiene.
    4. Escribe la entrada «dma-autocad» en .mcp.json (conserva las demás).
    5. Corre la autoprueba del conector.
  No necesita administrador. No instala nada en AutoCAD.
#>
[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$kit = Split-Path -Parent $PSScriptRoot
$conector = Join-Path $kit 'conectores\dma-autocad'
$venv = Join-Path $conector '.venv'
$python = Join-Path $venv 'Scripts\python.exe'

function Paso([string]$t) { Write-Host ''; Write-Host ("== " + $t) }
function Parar([string]$t) { Write-Host ''; Write-Host ("NO SE PUDO INSTALAR: " + $t); exit 1 }

Paso '1/5 AutoCAD completo'
$progids = @(Get-ChildItem 'Registry::HKEY_CLASSES_ROOT' -Name -ErrorAction SilentlyContinue | Where-Object { $_ -like 'AutoCAD.Application*' })
if ($progids.Count -eq 0) {
  Parar 'no hay AutoCAD completo registrado en este PC (AutoCAD LT no sirve). Corre scripts\diagnostico.ps1.'
}
Write-Host ("   OK: " + ($progids -join ', '))

Paso '2/5 Python 3.12'
$pyVersion = $null
try { $pyVersion = (& py -3.12 --version 2>$null) } catch { }
if (-not $pyVersion) {
  Parar 'falta Python 3.12. Instálalo con: winget install --id Python.Python.3.12 -e --scope user  (después cierra y abre la terminal).'
}
Write-Host ("   OK: " + $pyVersion)

Paso '3/5 Entorno del conector'
if (-not (Test-Path $python)) {
  & py -3.12 -m venv $venv
  if ($LASTEXITCODE -ne 0) { Parar 'no se pudo crear el entorno de Python.' }
}
& $python -m pip install --disable-pip-version-check --no-input --require-hashes --no-deps --only-binary=:all: -r (Join-Path $conector 'requirements-windows.txt')
if ($LASTEXITCODE -ne 0) { Parar 'pip no pudo instalar las dependencias fijadas (¿sin internet o huella distinta?).' }
Write-Host '   OK: dependencias instaladas con versión y huella fijas'

Paso '4/5 Registro en Claude Code (.mcp.json)'
$mcpRuta = Join-Path $kit '.mcp.json'
if (Test-Path $mcpRuta) { $mcp = Get-Content $mcpRuta -Raw -Encoding UTF8 | ConvertFrom-Json } else { $mcp = [pscustomobject]@{} }
if (-not ($mcp.PSObject.Properties.Name -contains 'mcpServers')) { $mcp | Add-Member -NotePropertyName mcpServers -NotePropertyValue ([pscustomobject]@{}) }
$entrada = [pscustomobject]@{
  type    = 'stdio'
  command = $python
  args    = @((Join-Path $conector 'arrancar.py'))
  env     = [pscustomobject]@{ DMA_CARPETA_TRABAJO = $kit; PYTHONUTF8 = '1' }
}
$mcp.mcpServers | Add-Member -NotePropertyName 'dma-autocad' -NotePropertyValue $entrada -Force
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($mcpRuta, ($mcp | ConvertTo-Json -Depth 10), $utf8)
foreach ($c in @('datos', 'informes', 'planes')) { New-Item -ItemType Directory -Force -Path (Join-Path $kit $c) | Out-Null }
Write-Host ("   OK: " + $mcpRuta)

Paso '5/5 Autoprueba'
$env:DMA_CARPETA_TRABAJO = $kit
& $python (Join-Path $conector 'arrancar.py') --autoprueba
if ($LASTEXITCODE -ne 0) { Parar 'la autoprueba falló (ver arriba).' }

Write-Host ''
Write-Host 'Listo. Sal de Claude Code (/exit), vuelve a entrar con «claude» en esta carpeta,'
Write-Host 'abre AutoCAD con un dibujo y pide: «Lista las capas del dibujo».'
