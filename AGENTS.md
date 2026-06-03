# AGENTS — Sistema de Inventario y Ventas para Abarrotes

## Alcance

**Sistema web interno para tienda de abarrotes:** productos, categorías, proveedores, compras, ventas, movimientos de inventario, reportes básicos y login con roles Administrador y Cajero.

Este repositorio raíz contiene **documentación y gobernanza Cursor**. El código vive en `backend/` y `frontend/`.

## Fuentes de verdad

| Tema | Documento |
|------|-----------|
| Requerimientos y criterios | [docs/requirements.md](docs/requirements.md) |
| Arquitectura | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Modelo de datos / DDL | `sql/` |
| Stack permitido | [docs/tech-stack.md](docs/tech-stack.md) |
| Entorno local | [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) |
| Rendimiento | [docs/PERFORMANCE.md](docs/PERFORMANCE.md) |

## Repositorios de código

| Capa | Ruta | Notas |
|------|------|-------|
| Backend | `backend/` | Ver [backend/README.md](backend/README.md) |
| Frontend | `frontend/` | Ver [frontend/README.md](frontend/README.md) |

Layout y sincronización: [docs/REPOS.md](docs/REPOS.md).

## Flujo de entrega (Cursor)

- Skill: [.cursor/skills/entregar-feature/SKILL.md](.cursor/skills/entregar-feature/SKILL.md)
- Rule: [.cursor/rules/delivery-workflow.mdc](.cursor/rules/delivery-workflow.mdc)
- Hook `stop`: [.cursor/hooks.json](.cursor/hooks.json)
- Reportes: [docs/test-reports/](docs/test-reports/)
- QA manual: [docs/QA-V1.md](docs/QA-V1.md)

Comandos de verificación:

- Tests backend: `cd backend && ./gradlew test`
- Build frontend: `cd frontend && npm run build`

## Fuera de alcance (V1)

Documentado en [docs/requirements.md](docs/requirements.md): facturación fiscal, POS, multi-sucursal, e-commerce, BI avanzado, export CSV.

## Al implementar

1. Leer `docs/file-responsibility-map.md` y `docs/project-structure.md` antes de crear archivos.
2. Respetar [docs/tech-stack.md](docs/tech-stack.md) — no introducir frameworks de la denylist.
3. Sincronizar documentación según [documentation-standards.mdc](.cursor/rules/documentation-standards.mdc).
4. Rendimiento en módulos CRUD/listados: [docs/PERFORMANCE.md](docs/PERFORMANCE.md) fases 1–4.
