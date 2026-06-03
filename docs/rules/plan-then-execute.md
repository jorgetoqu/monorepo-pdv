# Regla: Plan → ejecución

| | |
| --- | --- |
| **Archivo fuente** | `.cursor/rules/plan-then-execute.mdc` |
| **Descripción** | Planificar antes de ejecutar; esperar autorización explícita |
| **Alcance (`globs`)** | — |
| **Siempre activa** | Sí |

## Objetivo

Evitar implementaciones grandes sin revisión; respetar Plan mode y palabras de autorización del usuario.

## Contenido resumido

- Explorar → plan → revisión → ejecución
- No codear hasta «autorizo» / «ejecuta» / equivalente
- No ampliar alcance sin avisar
