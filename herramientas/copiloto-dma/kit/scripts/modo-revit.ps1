<#
  Cambia el conector de Revit entre modo lectura y modo escritura.

    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\modo-revit.ps1 -Modo lectura
    powershell -NoProfile -ExecutionPolicy Bypass -File scripts\modo-revit.ps1 -Modo escritura

  lectura   rvt-mcp arranca con --read-only --disable-send-code, y Claude Code
            deja usar sus herramientas sin preguntar (no pueden escribir).
  escritura rvt-mcp arranca con --disable-send-code (sin --read-only), y
            Claude Code PREGUNTA antes de cada herramienta de Revit.
  En los dos modos el envío de código queda apagado y denegado.
  Después de cambiar de modo hay que reiniciar Claude Code.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][ValidateSet('lectura', 'escritura')][string]$Modo
)

$ErrorActionPreference = 'Stop'
$kit = Split-Path -Parent $PSScriptRoot
$utf8 = New-Object System.Text.UTF8Encoding($false)
$rvt = (Get-Content (Join-Path $kit 'revit\versiones.json') -Raw -Encoding UTF8 | ConvertFrom-Json).'rvt-mcp'

$mcpRuta = Join-Path $kit '.mcp.json'
if (-not (Test-Path $mcpRuta)) { Write-Host 'No hay .mcp.json: corre primero scripts\instalar-revit.ps1.'; exit 1 }
$mcp = Get-Content $mcpRuta -Raw -Encoding UTF8 | ConvertFrom-Json
if (-not ($mcp.mcpServers.PSObject.Properties.Name -contains 'revit')) { Write-Host 'El conector de Revit no está instalado.'; exit 1 }
if ($Modo -eq 'lectura') { $extra = @($rvt.argumentos_lectura) } else { $extra = @($rvt.argumentos_escritura) }
$mcp.mcpServers.revit.args = @(@($rvt.comando_servidor.argumentos_base) + $extra)
[System.IO.File]::WriteAllText($mcpRuta, ($mcp | ConvertTo-Json -Depth 10), $utf8)

# Permisos locales del modo (settings.local.json no reemplaza las denegaciones
# de settings.json: el envío de código sigue denegado en los dos modos).
$localRuta = Join-Path $kit '.claude\settings.local.json'
if (Test-Path $localRuta) { $local = Get-Content $localRuta -Raw -Encoding UTF8 | ConvertFrom-Json } else { $local = [pscustomobject]@{} }
if (-not ($local.PSObject.Properties.Name -contains 'permissions')) { $local | Add-Member -NotePropertyName permissions -NotePropertyValue ([pscustomobject]@{}) }
$permitidas = @()
if ($local.permissions.PSObject.Properties.Name -contains 'allow') { $permitidas = @($local.permissions.allow | Where-Object { $_ -ne 'mcp__revit' }) }
if ($Modo -eq 'lectura') { $permitidas += 'mcp__revit' }
$local.permissions | Add-Member -NotePropertyName allow -NotePropertyValue $permitidas -Force
[System.IO.File]::WriteAllText($localRuta, ($local | ConvertTo-Json -Depth 10), $utf8)

Write-Host ("Conector de Revit en modo " + $Modo + " (" + ($mcp.mcpServers.revit.args -join ' ') + ").")
Write-Host 'Reinicia Claude Code (/exit y claude) para que tome el cambio.'
