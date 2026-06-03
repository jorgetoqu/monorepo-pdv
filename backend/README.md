# Backend — Sistema Inventario Ventas Abarrotes

API REST Spring Boot 3.4 + Java 21.

## Requisitos

- JDK 21
- PostgreSQL 16 (desarrollo: `abarrotes_dev`)

## Configuración

```bash
cp .env.example .env
# Editar credenciales y JWT_SECRET
```

## Ejecutar

```bash
.\gradlew.bat bootRun
```

Swagger: http://localhost:8080/swagger-ui.html

## Tests

```bash
.\gradlew.bat test
```

Ver [docs/TESTING.md](docs/TESTING.md).

## Documentación

- [docs/API.md](docs/API.md)
- Migraciones Flyway: `src/main/resources/db/migration/`
- Paquete base: `com.abarrotes`
