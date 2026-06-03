# API — Sistema Inventario Ventas Abarrotes

Base URL: `http://localhost:8080/api/v1`

Autenticación: header `Authorization: Bearer <token>` (excepto login).

## Auth

| Método | Ruta | Roles | Descripción |
|--------|------|-------|-------------|
| POST | `/auth/login` | Público | Login; body `{username, password}` |

## Catálogos

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/catalogos/{tipo}` | ADMIN, CAJERO |

Tipos: `estatus-general`, `tipo-movimiento`, `metodo-pago`, `estatus-operacion`.

## Categorías

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/categorias?page&size&sort&busqueda&estatusId` | ADMIN, CAJERO |
| GET | `/categorias/opciones` | ADMIN, CAJERO |
| GET | `/categorias/{id}` | ADMIN, CAJERO |
| POST | `/categorias` | ADMIN |
| PUT | `/categorias/{id}` | ADMIN |
| PATCH | `/categorias/{id}/estatus` | ADMIN |

## Proveedores

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/proveedores` | ADMIN, CAJERO |
| GET | `/proveedores/opciones` | ADMIN, CAJERO |
| GET | `/proveedores/{folio}` | ADMIN, CAJERO |
| POST | `/proveedores` | ADMIN |
| PUT | `/proveedores/{folio}` | ADMIN |
| PATCH | `/proveedores/{folio}/estatus` | ADMIN |

Folio autogenerado: `PROV00001`.

## Productos

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/productos` | ADMIN, CAJERO |
| GET | `/productos/opciones` | ADMIN, CAJERO |
| GET | `/productos/{codigo}` | ADMIN, CAJERO |
| POST | `/productos` | ADMIN |
| PUT | `/productos/{codigo}` | ADMIN |
| PATCH | `/productos/{codigo}/estatus` | ADMIN |

Filtros: `busqueda`, `estatusId`, `bajoStock`, `categoriaId`, `soloActivosConStock`.

Campo opcional en body: `urlImagen` (URL externa).

## Clientes (V1.1)

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/clientes` | ADMIN, CAJERO |
| GET | `/clientes/opciones` | ADMIN, CAJERO |
| GET | `/clientes/{id}` | ADMIN, CAJERO |
| POST | `/clientes` | ADMIN |
| PUT | `/clientes/{id}` | ADMIN |
| PATCH | `/clientes/{id}/estatus` | ADMIN |

## Cupones (V1.1)

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/cupones` | ADMIN |
| GET | `/cupones/{id}` | ADMIN |
| POST | `/cupones` | ADMIN |
| PUT | `/cupones/{id}` | ADMIN |
| PATCH | `/cupones/{id}/estatus` | ADMIN |
| POST | `/cupones/validar` | ADMIN, CAJERO |

Body validar: `{ codigo, subtotal }`.

## Compras

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/compras` | ADMIN, CAJERO |
| GET | `/compras/{folio}` | ADMIN, CAJERO |
| POST | `/compras` | ADMIN |
| PATCH | `/compras/{folio}/cancelar` | ADMIN |

Folio: `COM00001`. Transaccional RN06-07, RN12.

## Ventas

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/ventas` | ADMIN, CAJERO |
| GET | `/ventas/siguiente-folio` | ADMIN, CAJERO |
| GET | `/ventas/{folio}` | ADMIN, CAJERO |
| POST | `/ventas` | ADMIN, CAJERO |
| PATCH | `/ventas/{folio}/cancelar` | ADMIN |

Body POST ampliado (opcional): `clienteId`, `vendedorUsername`, `notas`, `cuponCodigo`, `aplicarIva`, `ventaSuspendidaId`.

## Ventas suspendidas (V1.1)

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/ventas/suspendidas` | ADMIN, CAJERO |
| GET | `/ventas/suspendidas/{id}` | ADMIN, CAJERO |
| POST | `/ventas/suspendidas` | ADMIN, CAJERO |
| DELETE | `/ventas/suspendidas/{id}` | ADMIN, CAJERO |

## POS meta (V1.1)

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/pos/vendedores` | ADMIN, CAJERO |

Folio: `VEN00001`. RN08-11; precio editable solo ADMIN (RN18).

## Inventario

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/inventario/movimientos` | ADMIN, CAJERO |
| POST | `/inventario/ajustes` | ADMIN |

Ajuste body: `{productoCodigo, tipo: ENTRADA|SALIDA, cantidad, motivo}`.

## Reportes

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/reportes/bajo-stock` | ADMIN, CAJERO |
| GET | `/reportes/ventas-dia` | ADMIN, CAJERO |
| GET | `/reportes/productos-mas-vendidos` | ADMIN, CAJERO |

## Usuarios

| Método | Ruta | Roles |
|--------|------|-------|
| GET | `/usuarios` | ADMIN |
| GET | `/usuarios/{id}` | ADMIN |
| POST | `/usuarios` | ADMIN |
| PUT | `/usuarios/{id}` | ADMIN |
| PATCH | `/usuarios/{id}/estatus` | ADMIN |

## Paginación

Respuesta estándar:

```json
{
  "content": [],
  "page": 0,
  "size": 20,
  "totalElements": 0,
  "totalPages": 0
}
```

## Swagger

`http://localhost:8080/swagger-ui.html`
