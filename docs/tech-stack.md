# Stack tecnológico — Sistema de Inventario y Ventas para Abarrotes

## Allowlist

| Capa | Tecnología | Versión / notas |
|------|------------|-----------------|
| Backend | Java + Spring Boot | Java 21, Spring Boot 3.4 |
| Frontend | Angular | 21+ standalone, zoneless, signals |
| UI | PrimeNG + PrimeIcons | v21, preset Aura customizado |
| Base de datos | PostgreSQL | 16 |
| Build backend | Gradle | Wrapper incluido |
| Build frontend | npm | Angular CLI |
| Migraciones | Flyway | `ddl-auto=validate` |
| Tests backend | JUnit 5 + MockMvc | ApiTest por módulo |
| Tests frontend | Vitest | `ng test` |
| API docs | SpringDoc OpenAPI | `/swagger-ui.html` |
| Auth | Spring Security + JWT | Roles ADMIN, CAJERO |

## Comandos de verificación

| Acción | Comando |
|--------|---------|
| Tests backend | `cd backend && ./gradlew test` |
| Build frontend | `cd frontend && npm run build` |
| Lint frontend | `cd frontend && npm run lint` |

## Denylist

No agregar sin requisito explícito en `requirements.md`:

- Next.js, React (frontend es Angular)
- OAuth / SSO / MFA
- Microservicios, colas, event sourcing
- ORM distinto a Spring Data JPA
- Facturación electrónica, terminales bancarias

## Packs Cursor activos

| Pack | Destino |
|------|---------|
| `react-spring/backend` | `backend/.cursor/rules/` |
| `angular-modern/frontend` | `frontend/.cursor/rules/` |
