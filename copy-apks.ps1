$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$downloadRoot = [Environment]::GetFolderPath("UserProfile") | Join-Path -ChildPath "Downloads"
$outputRoot = Join-Path $projectRoot "android\app\build\outputs\apk"
New-Item -ItemType Directory -Force $downloadRoot | Out-Null
$source = Join-Path $outputRoot "debug\app-debug.apk"
if (-not (Test-Path $source)) {
    throw "APK nao encontrado: $source"
}
Copy-Item -LiteralPath $source -Destination (Join-Path $downloadRoot "BINGO-POWER-DEV.apk") -Force

Write-Output "APK DEV copiado para: $downloadRoot"
