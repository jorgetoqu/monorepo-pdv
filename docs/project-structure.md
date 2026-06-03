# Estructura de proyecto

Árbol esperado tras inicializar `backend/` y `frontend/`. Ajustar nombres según [tech-stack.md](tech-stack.md).

## Raíz (documentación)

```
{{PROJECT_ROOT}}/
├── AGENTS.md
├── README.md
├── docs/
├── sql/                 # Opcional: DDL de referencia
├── scripts/
├── .cursor/
├── backend/
└── frontend/
```

## Backend (ejemplo Spring / API REST)

```
backend/
├── .cursor/rules/       # Reglas copiadas del pack
├── docs/
│   ├── API.md
│   └── TESTING.md
├── src/main/java/.../   # o equivalente
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── entity/
│   ├── dto/
│   ├── config/
│   └── exception/
└── src/test/
```

## Frontend (ejemplo SPA)

```
frontend/
├── .cursor/rules/
├── docs/
│   └── SCREENS.md
├── src/
│   ├── api/             # o data-access/
│   ├── pages/           # o features/*/pages/
│   ├── components/
│   ├── routes/
│   └── types/
└── public/
```

## Frontend (ejemplo Angular moderno)

```
frontend/src/app/
├── core/                # services, guards, interceptors
├── layout/
├── shared/
└── features/
    └── <feature>/
        ├── data-access/
        ├── models/
        ├── pages/
        └── <feature>.routes.ts
```

## Convención de nombres

| Elemento | Patrón |
|----------|--------|
| Módulo CRUD | `<Entidad>ListPage`, `<entidad>.api.ts` |
| Tests API | `<Modulo>ApiTest` o `<modulo>.spec.ts` |
| Docs por capa | `backend/docs/API.md`, `frontend/docs/SCREENS.md` |

Actualizar este archivo cuando el stack definitivo esté en `tech-stack.md`.
