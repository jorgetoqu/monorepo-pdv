# Mapa de responsabilidades por archivo

## Backend

| Archivo / capa | Responsabilidad | No debe |
|----------------|-----------------|---------|
| `*Controller` | HTTP, validación entrada, `@PreAuthorize` | Lógica de negocio |
| `*Service` | RN01–RN24, `@Transactional` | Detalles HTTP |
| `*Repository` | JPA, paginación, specs | Validar reglas negocio |
| `*Entity` | Mapeo BD | Lógica aplicación |
| `GlobalExceptionHandler` | Errores → JSON español | — |
| `SecuenciaFolioService` | Folios PROV/COM/VEN/MOV | — |
| `JwtService` / `SecurityConfig` | Auth JWT | — |

### Archivos concretos

| Archivo | Responsabilidad |
|---------|-----------------|
| `ProductoService` | CRUD producto, historial precios, RN01–02, RN16 |
| `CompraService` | Compra transaccional, cancelación RN06–07, RN12 |
| `VentaService` | Venta transaccional, cancelación RN08–11 |
| `InventarioService` | Movimientos consulta, ajustes RN13 |
| `ReporteService` | Bajo stock, ventas día, más vendidos |
| `CatalogoService` | Catálogos RN17 |

## Frontend

| Archivo / capa | Responsabilidad | No debe |
|----------------|-----------------|---------|
| `features/*/pages/*` | UI pantalla, estado local | HTTP directo |
| `features/*/data-access/*` | Llamadas API | Reglas negocio servidor |
| `core/auth/*` | Token, guards, interceptor | — |
| `layout/*` | Shell, sidebar, menú | — |
| `shared/*` | Componentes reutilizables | Fetch datos |

### Archivos concretos

| Archivo | Responsabilidad |
|---------|-----------------|
| `core/auth/auth.service.ts` | Login, token, roles |
| `core/auth/auth.guard.ts` | Rutas protegidas |
| `core/auth/role.guard.ts` | Rutas solo ADMIN |
| `layout/shell.component.ts` | Menú lateral EDR |
| `shared/pagination/*` | Listados paginados |

## Documentación

| Archivo | Responsabilidad |
|---------|-----------------|
| `docs/requirements.md` | HUs, RN |
| `backend/docs/API.md` | Contrato REST |
| `frontend/docs/SCREENS.md` | Mapa pantallas |
