# Arquitectura — Sistema de Inventario y Ventas para Abarrotes

## Repositorios

```mermaid
flowchart LR
  docs[Repo documentacion]
  be[backend Spring Boot]
  fe[frontend Angular]
  db[(PostgreSQL)]
  docs --> be
  docs --> fe
  fe -->|JWT REST| be
  be --> db
```

| Capa | Responsabilidad |
|------|-----------------|
| **Raíz** | Requerimientos, arquitectura, SQL de referencia, gobernanza Cursor |
| **`backend/`** | API REST, persistencia, seguridad JWT, reglas de negocio |
| **`frontend/`** | SPA Angular, guards, formularios, listados |

## Stack

```
[Angular 21 SPA] ←→ [Spring Boot REST /api/v1] ←→ [PostgreSQL + Flyway]
                           ↓
                    [Spring Security JWT]
                           ↓
                 [Servicios transaccionales]
```

Ver [tech-stack.md](tech-stack.md).

## Capas backend

```
Controller → Service → Repository → Base de datos
```

- **Controller:** rutas HTTP, validación de entrada, `@PreAuthorize`.
- **Service:** RN01–RN24, transacciones `@Transactional`.
- **Repository:** JPA queries, paginación, fetch joins (PERFORMANCE fase 1).
- **Entity:** mapeo JPA alineado a `sql/V1__schema.sql`.

## Capas frontend

```
features/pages → data-access → models
core/ (auth, guards, interceptors)
layout/ (shell, sidebar)
shared/ (FormField, EntitySelect, Pagination, ConfirmModal)
```

## Flujos críticos

### Flujo — Registrar venta

1. Cliente envía POST `/api/v1/ventas` con detalle (producto, cantidad, precio).
2. Service valida stock suficiente por línea (RN08).
3. Genera folio VEN00001 (RN03).
4. Inserta venta + detalle; descuenta stock (RN09).
5. Crea movimiento tipo Salida por producto (RN10).
6. Commit transaccional.

### Flujo — Cancelar venta

1. PATCH `/api/v1/ventas/{folio}/cancelar` (solo ADMIN).
2. Valida estatus Registrada.
3. Cambia estatus a Cancelada; reintegra stock (RN11).
4. Crea movimientos tipo Reversa venta.

### Flujo — Registrar compra

1. POST `/api/v1/compras` con proveedor y detalle (mín. 1 producto, RN24).
2. Genera folio COM00001; incrementa stock (RN06).
3. Movimiento tipo Entrada por línea (RN07).

### Flujo — Cancelar compra

1. PATCH `/api/v1/compras/{folio}/cancelar` (solo ADMIN).
2. Valida stock suficiente para revertir cada línea (RN12).
3. Descuenta stock; movimiento Reversa compra.

### Flujo — Ajuste manual

1. POST `/api/v1/inventario/ajustes` (solo ADMIN).
2. Valida salida no excede stock (RN13).
3. Actualiza existencia; movimiento Ajuste entrada/salida.

## Seguridad V1

| Aspecto | Decisión |
|---------|----------|
| Autenticación | JWT tras POST `/api/v1/auth/login` |
| Autorización | Roles ADMIN, CAJERO — `@PreAuthorize` + guards Angular |
| Secretos | `JWT_SECRET`, datasource en `.env` |

### Matriz de permisos (RN18)

| Acción | ADMIN | CAJERO |
|--------|-------|--------|
| CRUD maestros | Sí | No |
| Consultar productos | Sí | Sí |
| Registrar venta | Sí | Sí |
| Editar precio en venta | Sí | No |
| Cancelar venta/compra | Sí | No |
| Ajustes inventario | Sí | No |
| Usuarios | Sí | No |

## Fuera de alcance

Ver [requirements.md](requirements.md): facturación fiscal, POS, multi-sucursal, e-commerce, export CSV V2.
