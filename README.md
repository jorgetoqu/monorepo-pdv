# Sistema de Inventario y Ventas para Abarrotes

Sistema web V1 para gestión de inventario, compras, ventas y reportes operativos de una tienda de abarrotes.

## Stack

| Capa | Tecnología |
|------|------------|
| Backend | Java 21, Spring Boot 3, PostgreSQL, JWT |
| Frontend | Angular 21 standalone zoneless |
| BD | PostgreSQL 16 (Docker Compose) |

## Inicio rápido

```bash
# Base de datos
docker compose up -d

# Backend (puerto 8080)
cd backend
copy .env.example .env
.\gradlew.bat bootRun

# Frontend (puerto 4200)
cd frontend
npm install
npm start
```

**Credenciales demo:** `admin` / `admin123` (ADMIN), `cajero` / `cajero123` (CAJERO)

## Documentación

| Tema | Documento |
|------|-----------|
| Requerimientos | [docs/requirements.md](docs/requirements.md) |
| Arquitectura | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| API | [backend/docs/API.md](backend/docs/API.md) |
| Pantallas | [frontend/docs/SCREENS.md](frontend/docs/SCREENS.md) |
| Entorno | [docs/ENVIRONMENT.md](docs/ENVIRONMENT.md) |
| QA manual | [docs/QA-V1.md](docs/QA-V1.md) |

## Verificación

```bash
cd backend && .\gradlew.bat test
cd frontend && npm run build
```

## Origen

Desarrollado desde plantilla Cursor con especificaciones [DP](DP-Sistema-Inventario-Ventas-Abarrotes.md) y [EDR](EDR-Sistema-Inventario-Ventas-Abarrotes.md).
