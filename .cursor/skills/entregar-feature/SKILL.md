---
name: entregar-feature
description: Entrega features con docs sincronizados, tests, rendimiento fases 1-4 y reporte markdown. Usar con nueva HU, pantalla, endpoint, módulo CRUD o "siguiendo entregar-feature".
---

# Entregar feature — {{PROJECT_NAME}}

## Antes de codear

1. Leer HU/RN en [docs/requirements.md](../../docs/requirements.md).
2. Identificar capa: raíz docs / `backend/` / `frontend/`.
3. Respetar alcance V1 y [scope-guardrails.mdc](../../rules/scope-guardrails.mdc).

## Implementación

### Backend

- Capas: controller → service → repository (ver [architecture-governance.mdc](../../rules/architecture-governance.mdc)).
- Reglas de negocio en **service**.
- Rendimiento: [performance-standards.mdc](../../rules/performance-standards.mdc) + [docs/PERFORMANCE.md](../../docs/PERFORMANCE.md).
- Mensajes de error legibles en español.

### Frontend

- Orden: types/modelos → api/data-access → validación → pages → routes.
- HTTP solo en capa api.
- Rendimiento y [docs/design-system.md](../../docs/design-system.md).

---

## Nuevo módulo — orden obligatorio

### 1. Código + rendimiento (CRUD/listados)

| Fase | Backend | Frontend |
|------|---------|----------|
| **1** | Sin N+1; detalle con relaciones cargadas | — |
| **2** | Paginación; `/opciones` | filtersReady; AbortController |
| **3** | DTO opciones ligero | Caché catálogos; selects → opciones |
| **4** | size 20, max 100; índices | Paginación; reset page al filtrar |

Checklist detallado en [docs/PERFORMANCE.md](../../docs/PERFORMANCE.md).

### 2. Tests del módulo

Crear o ampliar tests según [testing-standards.mdc](../../rules/testing-standards.mdc) (matriz 11 escenarios adaptada).

Documentar en `backend/docs/TESTING.md` cuando exista.

### 3. Ejecutar tests (misma sesión)

```bash
{{TEST_CMD_BACKEND}}
```

Ajustar comando por módulo según [docs/tech-stack.md](../../docs/tech-stack.md). **No cerrar sin PASS** (o FAIL documentado con plan).

### 4. Build frontend (si aplica)

```bash
{{BUILD_CMD_FRONTEND}}
```

Actualizar `frontend/docs/SCREENS.md`.

### 5. Suite + reporte

```powershell
.\scripts\generate-test-report.ps1 -Feature "<nombre-modulo>"
```

O crear manualmente desde [docs/test-reports/_template.md](../../docs/test-reports/_template.md).

---

## Documentación obligatoria

| Cambio | Actualizar |
|--------|------------|
| Pantalla nueva | `frontend/docs/SCREENS.md` |
| Endpoint / módulo | `backend/docs/API.md`, `backend/docs/TESTING.md` |
| Modelo BD | `docs/requirements.md`, `sql/` |
| Patrón nuevo | rule `.mdc` o [docs/PERFORMANCE.md](../../docs/PERFORMANCE.md) |

## No marcar done si

- FAIL en tests sin plan de corrección
- Falta test de módulo en API nueva
- CRUD sin checklist rendimiento aplicado
- Sin reporte en `docs/test-reports/` cuando hubo tests

## Invocación

> Implementa HU-00X siguiendo entregar-feature

> Crea el módulo [entidad] con tests completos
