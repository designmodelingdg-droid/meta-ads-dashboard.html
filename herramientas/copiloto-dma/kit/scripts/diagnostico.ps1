<#
  Diagnóstico del PC para el Copiloto Design Modeling Academy.
  SOLO LEE: no instala, no cambia nada, no manda nada a internet.

  Uso:
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\diagnostico.ps1
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\diagnostico.ps1 -Plan Pro -NoInteractivo

  Escribe el informe en informes\diagnostico_<fecha>.txt y .json. No guarda el
  nombre del usuario ni el del equipo.
#>
[CmdletBinding()]
param(
  [ValidateSet('Pro', 'Max', 'Team', 'Enterprise', 'Gratis', 'NoSe', '')]
  [string]$Plan = '',
  [switch]$NoInteractivo
)

$ErrorActionPreference = 'Continue'
$kit = Split-Path -Parent $PSScriptRoot
$lineas = New-Object System.Collections.Generic.List[string]
$resultado = [ordered]@{ fecha = (Get-Date -Format 'yyyy-MM-dd HH:mm'); version_diagnostico = '1.0.0' }

function Anotar([string]$texto) { $lineas.Add($texto); Write-Host $texto }
function Ocultar([string]$ruta) {
  if ($ruta -and $env:USERPROFILE) { return $ruta.Replace($env:USERPROFILE, '%USERPROFILE%') }
  return $ruta
}
function ProgramasInstalados {
  $raices = @(
    'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*',
    'HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*'
  )
  foreach ($r in $raices) {
    Get-ItemProperty -Path $r -ErrorAction SilentlyContinue |
      Where-Object { $_.DisplayName } |
      Select-Object DisplayName, DisplayVersion
  }
}

Anotar '=== Diagnóstico · Copiloto Design Modeling Academy ==='
Anotar ("Fecha: " + $resultado.fecha)
Anotar ''

# ------------------------------------------------------------ 1. Windows
$so = Get-CimInstance Win32_OperatingSystem
$build = [int]$so.BuildNumber
$ramGB = [math]::Round($so.TotalVisibleMemorySize / 1MB, 1)
$windowsOk = ($build -ge 17763) -and ($so.OSArchitecture -match '64')
$resultado.windows = [ordered]@{ nombre = $so.Caption; version = $so.Version; build = $build; arquitectura = $so.OSArchitecture; ram_gb = $ramGB; ok = $windowsOk }
Anotar '[1] Windows'
Anotar ("    " + $so.Caption + " · versión " + $so.Version + " · " + $so.OSArchitecture)
Anotar ("    RAM: " + $ramGB + " GB")
if (-not $windowsOk) { Anotar '    NO SIRVE: hace falta Windows 10 (1809 o posterior) u 11 de 64 bits.' }
elseif ($ramGB -lt 8) { Anotar '    AVISO: menos de 8 GB de RAM. Claude Code pide 4 GB; AutoCAD o Revit abiertos a la vez piden más.' }
else { Anotar '    OK' }
Anotar ''

$programas = @(ProgramasInstalados)

# ------------------------------------------------------------ 2. AutoCAD
Anotar '[2] AutoCAD'
$acad = @()
$claves = Get-ChildItem 'HKLM:\SOFTWARE\Autodesk\AutoCAD' -ErrorAction SilentlyContinue
foreach ($release in $claves) {
  foreach ($producto in (Get-ChildItem $release.PSPath -ErrorAction SilentlyContinue)) {
    $p = Get-ItemProperty $producto.PSPath -ErrorAction SilentlyContinue
    if ($p.ProductName) { $acad += [ordered]@{ producto = $p.ProductName; release = $release.PSChildName } }
  }
}
$progids = @(Get-ChildItem 'Registry::HKEY_CLASSES_ROOT' -Name -ErrorAction SilentlyContinue | Where-Object { $_ -like 'AutoCAD.Application*' })
$lt = @($programas | Where-Object { $_.DisplayName -match 'AutoCAD LT' } | Select-Object -ExpandProperty DisplayName -Unique)
$acadCompleto = ($acad.Count -gt 0) -and ($progids.Count -gt 0)
$acadEnMarcha = [bool](Get-Process -Name acad -ErrorAction SilentlyContinue)
$resultado.autocad = [ordered]@{ completo = $acadCompleto; productos = $acad; progids = $progids; lt_instalado = $lt; abierto_ahora = $acadEnMarcha }
foreach ($a in $acad) { Anotar ("    Completo: " + $a.producto + " (" + $a.release + ")") }
if ($progids.Count -gt 0) { Anotar ("    ProgID registrados: " + ($progids -join ', ')) }
foreach ($l in $lt) { Anotar ("    LT: " + $l) }
if ($acadCompleto) {
  Anotar '    OK para el Copiloto AutoCAD.'
} elseif ($lt.Count -gt 0) {
  Anotar '    NO SIRVE para el Copiloto AutoCAD: solo hay AutoCAD LT. Autodesk no permite que'
  Anotar '    programas externos controlen AutoCAD LT. Hace falta AutoCAD completo.'
} else {
  Anotar '    No se encontró AutoCAD completo. El Copiloto AutoCAD no funcionará en este PC.'
}
if ($acadEnMarcha) { Anotar '    AutoCAD está abierto ahora.' }
Anotar ''

# ------------------------------------------------------------ 3. Revit
Anotar '[3] Revit'
$revit = @()
$revitLT = @()
foreach ($p in $programas) {
  if ($p.DisplayName -match '^(Autodesk )?Revit LT (20\d\d)') { $revitLT += $p.DisplayName }
  elseif ($p.DisplayName -match '^(Autodesk )?Revit (20\d\d)(\.\d+)?$') {
    $revit += [ordered]@{ producto = $p.DisplayName; anio = [int]$Matches[2]; version = $p.DisplayVersion }
  }
}
$revit = @($revit | Sort-Object { $_.anio } -Unique)
$revitLT = @($revitLT | Select-Object -Unique)
$compatibles = @($revit | Where-Object { $_.anio -ge 2022 -and $_.anio -le 2027 })
$resultado.revit = [ordered]@{ completos = $revit; compatibles_rvt_mcp = @($compatibles | ForEach-Object { $_.anio }); lt_instalado = $revitLT }
foreach ($r in $revit) { Anotar ("    Completo: " + $r.producto + " · " + $r.version) }
foreach ($l in $revitLT) { Anotar ("    LT: " + $l) }
if ($compatibles.Count -gt 0) {
  Anotar ("    OK para el Copiloto Revit en: " + (($compatibles | ForEach-Object { $_.anio }) -join ', '))
} elseif ($revitLT.Count -gt 0 -and $revit.Count -eq 0) {
  Anotar '    NO SIRVE para el Copiloto Revit: Revit LT no admite complementos.'
} elseif ($revit.Count -gt 0) {
  Anotar '    Revit instalado, pero fuera de 2022 a 2027: el conector no lo soporta.'
} else {
  Anotar '    No se encontró Revit completo.'
}
Anotar ''

# ------------------------------------------------------------ 4. Claude Code
Anotar '[4] Claude Code y plan de Claude'
$claude = Get-Command claude -ErrorAction SilentlyContinue
$claudeVersion = $null
if ($claude) { try { $claudeVersion = (& claude --version 2>$null | Select-Object -First 1) } catch { } }
$sesion = $false
$cfg = Join-Path $env:USERPROFILE '.claude.json'
if (Test-Path $cfg) { $sesion = [bool](Select-String -Path $cfg -Pattern '"oauthAccount"' -Quiet) }
$planDeclarado = $Plan
if (-not $planDeclarado -and -not $NoInteractivo) {
  $planDeclarado = (Read-Host 'Qué plan de Claude tienes? (Pro / Max / Team / Enterprise / Gratis / NoSe)').Trim()
}
if (-not $planDeclarado) { $planDeclarado = 'NoSe' }
$planOk = $planDeclarado -in @('Pro', 'Max', 'Team', 'Enterprise')
$resultado.claude = [ordered]@{ instalado = [bool]$claude; version = $claudeVersion; sesion_iniciada = $sesion; plan_declarado = $planDeclarado; plan_ok = $planOk }
if ($claude) { Anotar ("    Claude Code: " + $claudeVersion) } else { Anotar '    Claude Code: NO instalado (irm https://claude.ai/install.ps1 | iex)' }
if ($sesion) { Anotar '    Sesión de Claude: iniciada' } else { Anotar '    Sesión de Claude: no se encontró (entra con: claude)' }
Anotar ("    Plan (declarado por el usuario, no se puede leer desde el PC): " + $planDeclarado)
if ($planDeclarado -eq 'Gratis') { Anotar '    NO SIRVE: el plan gratuito de Claude no incluye Claude Code. Hace falta Pro o Max.' }
elseif (-not $planOk) { Anotar '    Confirmar en claude.ai → Configuración → Facturación que el plan es Pro o Max.' }
Anotar ''

# ------------------------------------------------------------ 5. Python (solo AutoCAD)
Anotar '[5] Python 3.12 (solo para el Copiloto AutoCAD)'
$py = $null
try { $py = (& py -3.12 --version 2>$null) } catch { }
$resultado.python312 = [bool]$py
if ($py) { Anotar ("    " + $py) } else { Anotar '    No encontrado. Se instala con: winget install --id Python.Python.3.12 -e --scope user' }
Anotar ''

# ------------------------------------------------------------ 6. Carpeta del kit
Anotar '[6] Carpeta del kit'
$rutaOk = ($kit -notmatch '\s') -and ($kit -match '^[\x00-\x7F]+$')
$resultado.kit = [ordered]@{ ruta = (Ocultar $kit); ruta_ok = $rutaOk }
Anotar ("    " + (Ocultar $kit))
if (-not $rutaOk) { Anotar '    AVISO: la ruta tiene espacios o tildes. Mejor mover el kit a C:\Copiloto-DMA.' }
Anotar ''

# ------------------------------------------------------------ Veredicto
$listoAcad = $windowsOk -and $acadCompleto -and $planOk
$listoRevit = $windowsOk -and ($compatibles.Count -gt 0) -and $planOk
$resultado.veredicto = [ordered]@{ autocad = $listoAcad; revit = $listoRevit }
Anotar '=== Resultado ==='
if ($listoAcad) { Anotar 'Copiloto AutoCAD: SE PUEDE INSTALAR' } else { Anotar 'Copiloto AutoCAD: NO (ver arriba)' }
if ($listoRevit) { Anotar 'Copiloto Revit:   SE PUEDE INSTALAR' } else { Anotar 'Copiloto Revit:   NO (ver arriba)' }

$carpeta = Join-Path $kit 'informes'
New-Item -ItemType Directory -Force -Path $carpeta | Out-Null
$marca = Get-Date -Format 'yyyy-MM-dd_HHmm'
$txt = Join-Path $carpeta ("diagnostico_" + $marca + ".txt")
$json = Join-Path $carpeta ("diagnostico_" + $marca + ".json")
$utf8 = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllLines($txt, $lineas, $utf8)
[System.IO.File]::WriteAllText($json, ($resultado | ConvertTo-Json -Depth 6), $utf8)
Write-Host ''
Write-Host ("Informe: " + (Ocultar $txt))
