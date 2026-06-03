# Pack: Angular moderno (21+)

Referencia extraída de **angular-modern-app**.

## Estructura recomendada

```
frontend/src/app/
├── core/           # services, guards, interceptors, tokens
├── layout/         # shell, header
├── shared/         # UI reutilizable, pipes
└── features/<name>/
    ├── data-access/   # facades
    ├── models/
    ├── pages/
    └── <name>.routes.ts
```

## Convenciones

- Standalone components; `bootstrapApplication`
- `provideZonelessChangeDetection()` + signals
- Lazy routes: `loadComponent`, `loadChildren`
- Functional guards e interceptors (`CanActivateFn`, `HttpInterceptorFn`)
- `inject()` en lugar de constructor DI
- OnPush; control flow `@if` / `@for`
- Tests: Vitest + `ng test`

## Budgets (angular.json)

- Initial: warn 500kB, error 1MB
- Component styles: warn 8kB, error 16kB

## Activar

Copiar `.cursor/rules/_packs/angular-modern/frontend/*.mdc` → `frontend/.cursor/rules/`

Ajustar globs a `frontend/src/**/*.ts` (o ruta real).

## Rules snapshot

Ver [rules-snapshot/](rules-snapshot/) — copias legibles; fuente canónica en `_packs/`.
