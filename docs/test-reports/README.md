# Reportes de prueba

Cada entrega de feature debe dejar evidencia aquí cuando se ejecuten tests automatizados.

## Generar reporte (PowerShell)

Desde la raíz del proyecto:

```powershell
.\scripts\generate-test-report.ps1 -Feature "nombre-modulo"
```

Parámetros configurables en el script:

- Ruta del proyecto backend (`$BackendPath`)
- Comando de test (`$TestCommand`)

## Nombrado

`YYYY-MM-DD-<feature>.md` — ejemplo: `2026-06-02-alumnos.md`

## Plantilla

Copiar desde [_template.md](_template.md) o dejar que el script la rellene.

## Resultado esperado

- **PASS** — suite ejecutada sin fallos
- **FAIL** — documentar fallos y no cerrar la tarea sin plan de corrección
