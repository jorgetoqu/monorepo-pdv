# Plan de desarrollo

Orden recomendado para construir el proyecto **sin intentar todo de golpe**.

## Fase 1 — Documentación y gobernanza

Crear o revisar:

- [ ] `README.md`, `AGENTS.md`
- [ ] `docs/requirements.md`, `docs/tech-stack.md`
- [ ] `docs/ARCHITECTURE.md`, `docs/project-structure.md`
- [ ] `docs/file-responsibility-map.md`
- [ ] `.cursor/rules/` activas y pack elegido en `docs/packs/`

**Resultado:** contexto suficiente antes de generar código.

## Fase 2 — Entorno y esqueleto

- [ ] `docs/ENVIRONMENT.md` con valores reales
- [ ] `sql/` o migraciones si hay BD
- [ ] Proyecto en `backend/` y `frontend/` (build mínimo que arranque)
- [ ] `.env.example` sin secretos commiteados

**Resultado:** `{{TEST_CMD_BACKEND}}` y `{{BUILD_CMD_FRONTEND}}` ejecutables (aunque vacíos).

## Fase 3 — Dominio y API

- [ ] Entidades / modelos alineados a requirements
- [ ] Endpoints CRUD documentados en `backend/docs/API.md`
- [ ] Tests de API por módulo (matriz en `testing-standards.mdc`)

**Resultado:** API REST funcional para el primer módulo.

## Fase 4 — UI

- [ ] Primer módulo: types → api → validación → páginas → rutas
- [ ] `frontend/docs/SCREENS.md` actualizado
- [ ] Design system aplicado ([design-system.md](design-system.md))

**Resultado:** flujo CRUD visible en navegador.

## Fase 5 — Calidad y rendimiento

- [ ] Fases 1–4 de [PERFORMANCE.md](PERFORMANCE.md) en listados
- [ ] Suite de tests PASS
- [ ] Reporte en `docs/test-reports/`
- [ ] Checklist [QA-V1.md](QA-V1.md)

**Resultado:** feature lista para entrega según skill `entregar-feature`.

## Fase 6 — CI/CD (recomendado, no incluido en plantilla)

- [ ] Pipeline: lint, test, build en PR
- [ ] Protección de rama principal

Documentar herramientas elegidas en `docs/tech-stack.md`.

## Regla para el agente

No saltar fases. Si el usuario pide UI sin API, proponer completar Fase 3 primero o acotar el alcance explícitamente.
