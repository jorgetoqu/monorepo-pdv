# Pack: React + Spring Boot

Referencia extraída de **sistema alumnos**.

## Backend

- Java 21, Spring Boot 3, Gradle
- Capas: controller → service → repository
- API `/api/v1/`
- PostgreSQL, `ddl-auto=validate`
- `BusinessException` + JSON `message` en español
- ApiTest por módulo en `controller.api`

## Frontend

- React, TypeScript, Vite
- Orden módulo: types → api → validation → pages → routes
- HTTP solo en `src/api/`
- Design system: variables CSS en `index.css`

## Activar

| Origen | Destino |
|--------|---------|
| `_packs/react-spring/backend/*.mdc` | `backend/.cursor/rules/` |
| `_packs/react-spring/frontend/*.mdc` | `frontend/.cursor/rules/` |

## Rendimiento

Alinear con [docs/PERFORMANCE.md](../../PERFORMANCE.md) — reglas `performance-standards-*.mdc` en el pack.

## Rules snapshot

Ver [rules-snapshot/](rules-snapshot/).
