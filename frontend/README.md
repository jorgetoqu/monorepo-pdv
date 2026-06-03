# Frontend — Sistema Inventario y Ventas Abarrotes

Angular 21 standalone, zoneless, signals.

## Comandos

| Acción | Comando |
|--------|---------|
| Desarrollo | `npm start` |
| Build | `npm run build` |
| Tests | `npm run test` |
| Lint | `npm run lint` |

## Estructura

```
src/app/
├── core/       auth, guards, interceptors, catalogo
├── layout/     shell, sidebar
├── shared/     componentes UI reutilizables
└── features/   módulos lazy por dominio
```

Pantallas documentadas en [docs/SCREENS.md](docs/SCREENS.md).

API base: `http://localhost:8080/api/v1` (ver `src/environments/environment.ts`).
