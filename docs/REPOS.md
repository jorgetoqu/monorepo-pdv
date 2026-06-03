# Repositorios del proyecto

## Estructura local (mono-carpeta)

Una carpeta padre con documentación en la raíz y subcarpetas de código. Cada subcarpeta puede tener su propio `.git`.

```
{{PROJECT_ROOT}}/
├── AGENTS.md
├── README.md
├── docs/                    # Documentación canónica y reportes
├── sql/                     # DDL de referencia (opcional)
├── .cursor/                 # Rules, skills, hooks (raíz)
├── scripts/
├── backend/                 # Código servidor — git opcional independiente
└── frontend/                # Código cliente — git opcional independiente
```

## Enlaces

| Capa | Descripción | README |
|------|-------------|--------|
| Documentación | Requerimientos, arquitectura, QA, rendimiento | [README.md](../README.md) |
| Backend | API, persistencia, tests de integración | [backend/README.md](../backend/README.md) |
| Frontend | UI, cliente HTTP, tests UI | [frontend/README.md](../frontend/README.md) |

## Clonar / inicializar

```bash
# Desde la raíz del proyecto
cd backend && git init    # si aún no es repo
cd ../frontend && git init
```

Al copiar desde **plantilla**, usar el skill `iniciar-proyecto` para renombrar placeholders y elegir pack de stack.

## Sincronización de cambios

| Cambio | Actualizar en raíz | Actualizar en código |
|--------|-------------------|----------------------|
| Modelo de datos | `docs/requirements.md`, `sql/` | Entidades / migraciones en `backend/` |
| API REST | `docs/requirements.md`, `backend/docs/API.md` (crear) | Controllers, DTOs |
| Pantallas / UX | `docs/requirements.md`, `frontend/docs/SCREENS.md` (crear) | Páginas, rutas |
| Stack / dependencias | `docs/tech-stack.md` | `package.json`, `build.gradle`, etc. |
| Reglas Cursor por capa | — | Copiar desde `docs/packs/` → `backend/.cursor/rules`, `frontend/.cursor/rules` |

## Workspace Cursor multi-raíz

Para trabajar con varios proyectos de referencia, añadir carpetas con **File → Add Folder to Workspace**. La gobernanza activa es la del repo donde se edita código; la raíz mantiene las rules con `alwaysApply: true`.
