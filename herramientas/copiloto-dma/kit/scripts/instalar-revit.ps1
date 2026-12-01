<#
  Instala el conector de Revit del Copiloto Design Modeling Academy:
  bimwright/rvt-mcp (Apache-2.0) en la versión FIJADA en revit\versiones.json,
  con el envío de código apagado y en modo lectura.

  Cliente:
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\instalar-revit.ps1

  Solo Design Modeling Academy (día de prueba, paso R0): fijar la huella del
  archivo del release que se revisó a mano.
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\instalar-revit.ps1 -Fijar -Archivo C:\Descargas\<archivo>

  Se detiene si:
    - no hay Revit completo 2022 a 2027 (Revit LT no admite complementos);
    - versiones.json tiene campos PENDIENTE;
    - la huella SHA-256 del archivo descargado no coincide.
#>
[CmdletBinding()]
param(
  [switch]$Fijar,
  [string]$Archivo
)

$ErrorActionPreference = 'Stop'
$kit = Split-Path -Parent $PSScriptRoot
$versionesRuta = Join-Path $kit 'revit\versiones.json'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$cfg = Get-Content $versionesRuta -Raw -Encoding UTF8 | ConvertFrom-Json
$rvt = $cfg.'rvt-mcp'

function Paso([string]$t) { Write-Host ''; Write-Host ("== " + $t) }
function Parar([string]$t) { Write-Host ''; Write-Host ("NO SE PUDO INSTALAR: " + $t); exit 1 }
function Pendiente($valor) { return ([string]$valor) -match 'PENDIENTE' }

# ------------------------------------------------------- modo -Fijar (Gabriel)
if ($Fijar) {
  if (-not $Archivo -or -not (Test-Path $Archivo)) { Parar 'indica el archivo del release con -Archivo.' }
  $hash = (Get-FileHash $Archivo -Algorithm SHA256).Hash
  $rvt.asset_windows = Split-Path $Archivo -Leaf
  $rvt.sha256 = $hash
  $rvt.verificado_el = (Get-Date -Format 'yyyy-MM-dd')
  [System.IO.File]::WriteAllText($versionesRuta, ($cfg | ConvertTo-Json -Depth 10), $utf8)
  Write-Host ("Fijado " + $rvt.version + " · " + $rvt.asset_windows + " · SHA-256 " + $hash)
  Write-Host 'Completa a mano instalar_addin y comando_servidor (ver README del release) y verificado_por.'
  exit 0
}

Paso '1/6 Revit completo compatible'
$anios = @()
$raices = @('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*', 'HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*')
foreach ($r in $raices) {
  foreach ($p in (Get-ItemProperty -Path $r -ErrorAction SilentlyContinue)) {
    if ($p.DisplayName -match '^(Autodesk )?Revit (20\d\d)(\.\d+)?$') { $anios += [int]$Matches[2] }
  }
}
$anios = @($anios | Sort-Object -Unique | Where-Object { $rvt.revit_soportados -contains $_ })
if ($anios.Count -eq 0) { Parar 'no hay Revit completo entre 2022 y 2027 (Revit LT no admite complementos).' }
Write-Host ("   OK: Revit " + ($anios -join ', '))

Paso '2/6 Versión fijada'
foreach ($campo in @($rvt.asset_windows, $rvt.sha256, $rvt.instalar_addin.ejecutable, $rvt.comando_servidor.ejecutable, $rvt.verificado_por)) {
  if (-not $campo -or (Pendiente $campo)) { Parar 'esta copia del kit todavía no tiene fijada la versión de rvt-mcp. Escribe al soporte de Design Modeling Academy.' }
}
Write-Host ("   rvt-mcp " + $rvt.version + " · " + $rvt.asset_windows)

Paso '3/6 Descarga y huella'
$base = Join-Path $env:LOCALAPPDATA ('CopilotoDMA\rvt-mcp\' + $rvt.version)
$descargas = Join-Path $env:LOCALAPPDATA 'CopilotoDMA\descargas'
New-Item -ItemType Directory -Force -Path $base, $descargas | Out-Null
$destino = Join-Path $descargas $rvt.asset_windows
if (-not (Test-Path $destino)) {
  $url = $rvt.url_descarga.Replace('{asset}', $rvt.asset_windows)
  [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
  Invoke-WebRequest -Uri $url -OutFile $destino -UseBasicParsing
}
$hash = (Get-FileHash $destino -Algorithm SHA256).Hash
if ($hash -ne $rvt.sha256.ToUpper()) {
  Remove-Item $destino -Force
  Parar ("la huella del archivo descargado no coincide con la fijada. Esperada " + $rvt.sha256 + ", obtenida " + $hash + ". No se instaló nada.")
}
Write-Host '   OK: huella SHA-256 coincide'
if ($destino -like '*.zip') { Expand-Archive -Path $destino -DestinationPath $base -Force } else { Copy-Item $destino $base -Force }
$terceros = Join-Path $kit 'revit\terceros'
New-Item -ItemType Directory -Force -Path $terceros | Out-Null
Get-ChildItem $base -Recurse -Include 'LICENSE*', 'NOTICE*' -ErrorAction SilentlyContinue | Select-Object -First 4 | Copy-Item -Destination $terceros -Force

Paso '4/6 Complemento en Revit'
$instalador = Join-Path $base $rvt.instalar_addin.ejecutable
if (-not (Test-Path $instalador)) { Parar ("no se encuentra " + $instalador + " dentro del release.") }
foreach ($anio in $anios) {
  $argumentos = @($rvt.instalar_addin.argumentos | ForEach-Object { ([string]$_).Replace('{anio}', [string]$anio) })
  Write-Host ("   Revit " + $anio)
  & $instalador @argumentos
  if ($LASTEXITCODE -ne 0) { Parar ("el instalador del complemento falló para Revit " + $anio + ".") }
}

Paso '5/6 Registro en Claude Code (.mcp.json)'
$servidor = Join-Path $base $rvt.comando_servidor.ejecutable
if (-not (Test-Path $servidor)) { Parar ("no se encuentra el servidor " + $servidor + ".") }
$mcpRuta = Join-Path $kit '.mcp.json'
if (Test-Path $mcpRuta) { $mcp = Get-Content $mcpRuta -Raw -Encoding UTF8 | ConvertFrom-Json } else { $mcp = [pscustomobject]@{} }
if (-not ($mcp.PSObject.Properties.Name -contains 'mcpServers')) { $mcp | Add-Member -NotePropertyName mcpServers -NotePropertyValue ([pscustomobject]@{}) }
$entrada = [pscustomobject]@{
  type    = 'stdio'
  command = $servidor
  args    = @(@($rvt.comando_servidor.argumentos_base) + @($rvt.argumentos_lectura))
}
$mcp.mcpServers | Add-Member -NotePropertyName 'revit' -NotePropertyValue $entrada -Force
[System.IO.File]::WriteAllText($mcpRuta, ($mcp | ConvertTo-Json -Depth 10), $utf8)
Write-Host ("   OK: " + $mcpRuta)

Paso '6/6 Modo lectura'
& (Join-Path $PSScriptRoot 'modo-revit.ps1') -Modo lectura

Write-Host ''
Write-Host 'Listo. Abre Revit (acepta «Cargar siempre» para el complemento), sal de Claude Code (/exit),'
Write-Host 'vuelve a entrar con «claude» en esta carpeta y pide: «Lista los niveles del modelo».'
