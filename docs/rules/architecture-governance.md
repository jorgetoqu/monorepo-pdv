# Regla: Gobernanza de arquitectura

| | |
| --- | --- |
| **Archivo fuente** | `.cursor/rules/architecture-governance.mdc` |
| **Descripción** | Leer docs antes de codear; respetar capas |
| **Alcance (`globs`)** | — |
| **Siempre activa** | Sí |

## Objetivo

Forzar lectura de ARCHITECTURE, project-structure y file-responsibility-map antes de cambios.

## Contenido resumido

- No mezclar backend/frontend ni negocio/UI
- Capas controller→service→repository y pages→api
- Rules de stack en subcarpetas
