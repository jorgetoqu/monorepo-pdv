---
name: auditar-calidad
description: Auditoría de calidad — rules, tests, build, deuda y documentación. Usar con "revisar calidad", "auditar", "cierre de sprint" o "refactor".
---

# Auditar calidad

## 1. Contexto

Leer:

- [AGENTS.md](../../AGENTS.md)
- [docs/tech-stack.md](../../docs/tech-stack.md)
- [docs/development-plan.md](../../docs/development-plan.md)
- [docs/lessons-learned.md](../../docs/lessons-learned.md)

## 2. Gobernanza Cursor

| Ítem | Verificar |
|------|-----------|
| Rules raíz | 11 `.mdc` activos en `.cursor/rules/` (no vacíos) |
| Espejos | Cada regla activa tiene par en [docs/rules/](../../docs/rules/) |
| Packs | Si hay código, existen rules en `backend/.cursor/rules` y/o `frontend/.cursor/rules` |
| Skills | `entregar-feature`, `iniciar-proyecto` presentes |
| Hook stop | [.cursor/hooks.json](../../hooks.json) coherente con delivery-workflow |

## 3. Documentación

| Doc | Estado esperado |
|-----|-----------------|
| requirements.md | HUs con criterios; RN si aplica |
| ARCHITECTURE.md | Diagrama y flujos no vacíos |
| file-responsibility-map.md | Filas con archivos reales |
| API.md / SCREENS.md | Existen si hay backend/frontend |
| TESTING.md | Matriz tests ↔ endpoints (backend) |
| test-reports/ | Última entrega con PASS o FAIL explicado |

## 4. Tests y build

Ejecutar según tech-stack (reportar salida):

```bash
{{TEST_CMD_BACKEND}}
{{BUILD_CMD_FRONTEND}}
```

Opcional: `{{LINT_CMD_FRONTEND}}`

## 5. Rendimiento (muestreo)

Revisar un módulo CRUD al azar contra [docs/PERFORMANCE.md](../../docs/PERFORMANCE.md) fases 1–4.

## 6. Deuda y bugs

- Registrar hallazgos en [docs/lessons-learned.md](../../docs/lessons-learned.md)
- Si hay bug reproducible, sección en requirements o archivo `docs/bug-report.md` (crear si hace falta)
- Refactors propuestos: `docs/refactor-notes.md` (crear si hace falta) — **no aplicar sin autorización**

## 7. Informe al usuario

Entregar resumen:

```markdown
## Auditoría — [fecha]

### OK
- ...

### Riesgos / FAIL
- ...

### Recomendaciones priorizadas
1. ...
```

## Invocación

> Audita la calidad del proyecto

> Cierre de sprint: revisión según auditar-calidad
