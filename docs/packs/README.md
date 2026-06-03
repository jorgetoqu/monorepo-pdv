# Packs de stack (referencia)

Reglas y guías **opcionales**. No se aplican en la plantilla vacía hasta copiarlas al proyecto hijo.

## Activar un pack

1. Elegir pack según [tech-stack.md](../tech-stack.md).
2. Copiar archivos de [.cursor/rules/_packs/](../../.cursor/rules/_packs/) al destino:

| Origen `_packs/` | Destino |
|------------------|---------|
| `react-spring/backend/*` | `backend/.cursor/rules/` |
| `react-spring/frontend/*` | `frontend/.cursor/rules/` |
| `angular-modern/frontend/*` | `frontend/.cursor/rules/` |

3. Ajustar `globs` en frontmatter de cada `.mdc` (rutas `backend/src/...`, `frontend/src/...`).
4. Leer README del pack en esta carpeta.

## Packs disponibles

| Pack | Documentación | Rules snapshot |
|------|---------------|----------------|
| [angular-modern](angular-modern/README.md) | Estructura Angular 21+ | `angular-modern/rules-snapshot/` |
| [react-spring](react-spring/README.md) | React + Spring Boot | `react-spring/rules-snapshot/` |

## No copiar a la raíz

Las rules de `_packs/` tienen `alwaysApply: false` y globs específicos; deben vivir junto al código que gobiernan.
