---
name: iniciar-proyecto
description: Bootstrap de un nuevo proyecto copiando esta plantilla — placeholders, pack de stack, git y checklist. Usar con "nuevo proyecto desde plantilla" o "iniciar proyecto".
---

# Iniciar proyecto desde plantilla

## 1. Copiar plantilla

- Copiar carpeta `plantilla` al directorio del nuevo proyecto.
- Renombrar si aplica; abrir como workspace en Cursor.

## 2. Placeholders obligatorios

Buscar y reemplazar en todo el repo:

| Placeholder | Ejemplo |
|-------------|---------|
| `{{PROJECT_NAME}}` | Mi App |
| `{{V1_SCOPE}}` | Gestión de tareas V1 para admin |
| `{{PROJECT_ROOT}}` | ruta del proyecto |
| `{{TEST_CMD_BACKEND}}` | `cd backend && ./gradlew test` |
| `{{BUILD_CMD_FRONTEND}}` | `cd frontend && npm run build` |
| `{{LINT_CMD_FRONTEND}}` | `cd frontend && npm run lint` |
| `{{DB_NAME}}` | mi_app_dev |

Archivos clave: [AGENTS.md](../../AGENTS.md), [product-context.mdc](../../rules/product-context.mdc), [docs/requirements.md](../../docs/requirements.md), [docs/tech-stack.md](../../docs/tech-stack.md), [docs/ENVIRONMENT.md](../../docs/ENVIRONMENT.md).

## 3. Elegir pack de stack

Leer [docs/packs/README.md](../../docs/packs/README.md):

| Pack | Uso |
|------|-----|
| `angular-modern` | Frontend Angular 21+ |
| `react-spring` | React + Spring Boot |

Copiar reglas de `.cursor/rules/_packs/<pack>/` a:

- `backend/.cursor/rules/` — reglas backend
- `frontend/.cursor/rules/` — reglas frontend

Ajustar `globs` en cada `.mdc` a las rutas reales del proyecto.

## 4. Completar documentación base

- [ ] [docs/requirements.md](../../docs/requirements.md) — HUs y RN
- [ ] [docs/ARCHITECTURE.md](../../docs/ARCHITECTURE.md) — diagrama y flujos
- [ ] [docs/file-responsibility-map.md](../../docs/file-responsibility-map.md) — filas concretas
- [ ] [docs/tech-stack.md](../../docs/tech-stack.md) — allowlist/denylist

## 5. Código en subcarpetas

- Generar o clonar backend en `backend/`
- Generar o clonar frontend en `frontend/`
- Crear `.env.example` (sin secretos reales)
- Seguir [docs/development-plan.md](../../docs/development-plan.md) fase por fase

## 6. Git

```bash
git init
# Verificar .gitignore: .env, node_modules, build, .cursor/plans si no se versionan
```

Subcarpetas `backend/` y `frontend/` pueden tener `.git` propio ([docs/REPOS.md](../../docs/REPOS.md)).

## 7. Validación

- [ ] [docs/checklists/new-project.md](../../docs/checklists/new-project.md)
- Preguntar al agente: *¿Cuál es el flujo de entrega?* → debe citar AGENTS + `entregar-feature`

## Invocación

> Inicia el proyecto X desde plantilla con pack angular-modern

> Bootstrap: rellena placeholders para [nombre]
