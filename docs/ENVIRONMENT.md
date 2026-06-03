# Entorno de desarrollo

No commitear contraseñas reales.

## Base de datos

| Parámetro | Valor |
|-----------|--------|
| Motor | PostgreSQL 16 |
| Nombre BD | `abarrotes_dev` |
| Host | `localhost` |
| Puerto | `5433` (Docker; evita conflicto con PostgreSQL local en 5432) |
| Esquema | Flyway (`backend/src/main/resources/db/migration/`) |

### URL de conexión (JDBC)

```
jdbc:postgresql://localhost:5433/abarrotes_dev
```

### Política de esquema

- `spring.jpa.hibernate.ddl-auto=validate` — no crear tablas automáticamente
- No re-ejecutar scripts DDL en BD compartida sin acuerdo explícito
- Levantar BD: `docker compose up -d` en la raíz del proyecto

## Variables de entorno — backend

Copiar `backend/.env.example` → `backend/.env` (en `.gitignore`):

| Variable | Ejemplo |
|----------|---------|
| `DATASOURCE_URL` | `jdbc:postgresql://localhost:5433/abarrotes_dev` |
| `DATASOURCE_USERNAME` | `postgres` |
| `DATASOURCE_PASSWORD` | `postgres` |
| `JWT_SECRET` | *(cadena larga solo desarrollo)* |
| `JWT_EXPIRATION_MS` | `86400000` |

## Variables de entorno — frontend

| Variable | Valor por defecto |
|----------|-------------------|
| `API_URL` | `http://localhost:8080/api/v1` |

Configurado en `frontend/src/environments/environment.ts`.

## Puertos

| Servicio | Puerto |
|----------|--------|
| API backend | `8080` |
| Dev frontend | `4200` |
| Base de datos | `5433` (Docker) |

## Credenciales de desarrollo

| Uso | Usuario | Contraseña | Rol |
|-----|---------|------------|-----|
| Admin demo | `admin` | `admin123` | ADMIN |
| Cajero demo | `cajero` | `cajero123` | CAJERO |

Solo desarrollo; rotar en producción.

## Proxy / CORS

CORS habilitado en backend para `http://localhost:4200`. El frontend llama directamente al API.

## Solución de problemas

### `FATAL: la autentificación password falló para el usuario postgres`

Suele ocurrir cuando ya tienes **PostgreSQL instalado en Windows** en el puerto 5432 y el backend intenta conectarse a esa instancia (con otra contraseña) en lugar del contenedor Docker.

**Solución del proyecto:** Docker expone PostgreSQL en el puerto **5433**. Asegúrate de:

```bash
docker compose down
docker compose up -d
```

Y que `backend/.env` tenga `DATASOURCE_URL=jdbc:postgresql://localhost:5433/abarrotes_dev`.

**Alternativa:** usar tu PostgreSQL local cambiando en `.env` la URL, usuario y contraseña reales, y creando la BD `abarrotes_dev` manualmente.
