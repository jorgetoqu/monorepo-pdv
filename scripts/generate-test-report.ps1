#Requires -Version 5.1
<#
.SYNOPSIS
  Ejecuta tests del backend y genera reporte markdown en docs/test-reports/
.PARAMETER Feature
  Nombre de la feature o módulo para el archivo de salida
.PARAMETER BackendPath
  Ruta relativa al backend desde la raíz del proyecto
.PARAMETER TestCommand
  Comando de test (por defecto gradlew en Windows)
#>
param(
    [string]$Feature = "api-suite",
    [string]$BackendPath = "backend",
    [string]$TestCommand = ""
)

$ErrorActionPreference = "Stop"
$docsRoot = Split-Path $PSScriptRoot -Parent
$backend = Join-Path $docsRoot $BackendPath
$reportsDir = Join-Path $docsRoot "docs\test-reports"
$date = Get-Date -Format "yyyy-MM-dd"
$outFile = Join-Path $reportsDir "$date-$Feature.md"

if (-not (Test-Path $backend)) {
    Write-Warning "Backend no encontrado en: $backend. Generando reporte sin ejecutar tests."
    $exitCode = 1
} else {
    Push-Location $backend
    try {
        if ($TestCommand) {
            Invoke-Expression $TestCommand
        } elseif (Test-Path ".\gradlew.bat") {
            & .\gradlew.bat test
        } elseif (Test-Path ".\gradlew") {
            & ./gradlew test
        } else {
            Write-Warning "No se encontró gradlew. Defina -TestCommand."
            $exitCode = 1
        }
        if ($null -eq $exitCode) { $exitCode = $LASTEXITCODE }
    } finally {
        Pop-Location
    }
}

$result = if ($exitCode -eq 0) { "PASS" } else { "FAIL" }

$xmlPath = Join-Path $backend "build\test-results\test"
$total = 0
$failures = 0
$errors = 0
$skipped = 0

if (Test-Path $xmlPath) {
    Get-ChildItem $xmlPath -Filter "*.xml" -ErrorAction SilentlyContinue | ForEach-Object {
        [xml]$xml = Get-Content $_.FullName
        $suite = $xml.testsuite
        if ($suite) {
            $total += [int]$suite.tests
            $failures += [int]$suite.failures
            $errors += [int]$suite.errors
            $skipped += [int]$suite.skipped
        }
    }
}

$cmdRun = if ($TestCommand) { $TestCommand } else { "cd $BackendPath`n./gradlew test" }
$templatePath = Join-Path $reportsDir "_template.md"
$template = Get-Content $templatePath -Raw
$content = $template `
    -replace '\{\{FEATURE\}\}', $Feature `
    -replace '\{\{DATE\}\}', (Get-Date -Format "yyyy-MM-dd HH:mm") `
    -replace '\{\{RESULT\}\}', $result `
    -replace '\{\{COMMANDS\}\}', $cmdRun `
    -replace '\{\{TOTAL\}\}', $total `
    -replace '\{\{FAILURES\}\}', $failures `
    -replace '\{\{ERRORS\}\}', $errors `
    -replace '\{\{SKIPPED\}\}', $skipped `
    -replace '\{\{TEST_FILES\}\}', "(ajustar tras ejecutar tests)" `
    -replace '\{\{MODULO\}\}', $Feature `
    -replace '\{\{MODULO_TEST\}\}', "${Feature}Test" `
    -replace '\{\{MODULO_RESULT\}\}', $result `
    -replace '\{\{MODULO_CMD\}\}', $cmdRun `
    -replace '\{\{DOCS\}\}', "requirements.md, TESTING.md, API.md" `
    -replace '\{\{RULES\}\}', "testing-standards.mdc, delivery-workflow.mdc"

Set-Content -Path $outFile -Value $content -Encoding UTF8
Write-Host "Reporte generado: $outFile (resultado: $result)"
exit $exitCode
