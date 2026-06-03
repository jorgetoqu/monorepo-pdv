# Requerimientos — Sistema de Inventario y Ventas para Abarrotes

Documento canónico V1. Origen: [DP-Sistema-Inventario-Ventas-Abarrotes.md](../DP-Sistema-Inventario-Ventas-Abarrotes.md), [EDR-Sistema-Inventario-Ventas-Abarrotes.md](../EDR-Sistema-Inventario-Ventas-Abarrotes.md).

## Visión V1

Sistema web interno para administrar productos, categorías, proveedores, compras, ventas y movimientos de inventario de una tienda de abarrotes. Login con roles **Administrador** y **Cajero**. Reportes básicos operativos.

## Historias de usuario

### HU01 — Crear nuevo producto

**Como** administrador **quiero** crear productos **para** controlar existencia, precio y clasificación.

**Criterios:** formulario completo; unicidad código interno/barras; RN14–15; mensajes DP.

**Reglas:** RN01, RN02, RN14, RN15, RN19, RN20

### HU02 — Listado de productos

**Como** administrador o cajero **quiero** listar productos **para** consultar existencias y precios.

**Criterios:** tabla paginada; filtros búsqueda/estatus/bajo stock; mensaje vacío DP; cajero solo consulta.

**Reglas:** RN16, RN18

### HU03 — Detalle producto

**Como** administrador **quiero** ver detalle con tabs **para** consultar movimientos e historial de precios.

**Criterios:** tabs Detalle/Movimientos/Historial; editar; baja lógica; ajuste inventario.

**Reglas:** RN05, RN16

### HU04 — Registrar nueva venta

**Como** cajero o administrador **quiero** registrar venta **para** descontar inventario.

**Criterios:** búsqueda producto; validación stock; folio VEN; cajero no edita precio.

**Reglas:** RN08–RN10, RN18, RN21, RN23

### HU05 — Crear categoría | HU06 — Listado categorías

CRUD categorías; nombre único; baja lógica. **Reglas:** RN05, RN17

### HU07–HU09 — Proveedores

CRUD + detalle con tabs productos/compras. Folio PROV. **Reglas:** RN03–RN05, RN17

### HU10–HU12 — Compras

Registro transaccional; cancelación con validación stock. **Reglas:** RN06–RN07, RN12, RN22, RN24

### HU13–HU14 — Ventas listado y cancelación

Consulta y cancelación (solo ADMIN). **Reglas:** RN11, RN18

### HU15 — Movimientos inventario

Consulta filtrada; solo lectura.

### HU16 — Ajuste manual

Entrada/salida con motivo; solo ADMIN. **Reglas:** RN13

### HU17 — Bajo stock

Productos con stock_actual ≤ stock_minimo.

### HU18 — Ventas del día

Total y cantidad del día; excluye canceladas.

## Reglas de negocio

| ID | Regla |
|----|--------|
| RN01 | Código interno único |
| RN02 | Código barras único si se captura |
| RN03 | Folios automáticos PROV/COM/VEN/MOV |
| RN04 | Folio no editable |
| RN05 | Baja lógica, no eliminación física |
| RN06 | Compra incrementa stock |
| RN07 | Compra genera movimiento Entrada |
| RN08 | No vender sin stock |
| RN09 | Venta decrementa stock |
| RN10 | Venta genera movimiento Salida |
| RN11 | Cancelar venta reintegra stock |
| RN12 | Cancelar compra solo si hay stock para revertir |
| RN13 | Ajuste salida no excede stock |
| RN14 | Campo obligatorio vacío: borde rojo |
| RN15 | Guardar/Cobrar habilitado solo si formulario válido |
| RN16 | Productos inactivos no en ventas/compras/ajustes |
| RN17 | Catálogos desde BD en dropdowns |
| RN18 | Cajero: ventas y consulta; no precios/cancelaciones/ajustes |
| RN19 | Precio venta > 0 |
| RN20 | Stock no negativo |
| RN21 | Subtotal venta = cantidad × precio |
| RN22 | Subtotal compra = cantidad × costo |
| RN23 | Venta requiere al menos un producto |
| RN24 | Compra requiere al menos un producto |

## API (resumen)

Detalle en [backend/docs/API.md](../backend/docs/API.md).

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/v1/auth/login` | Autenticación JWT |
| GET | `/api/v1/catalogos/{tipo}` | Catálogos |
| * | `/api/v1/categorias` | CRUD categorías |
| * | `/api/v1/proveedores` | CRUD proveedores |
| * | `/api/v1/productos` | CRUD productos |
| * | `/api/v1/compras` | Compras + cancelar |
| * | `/api/v1/ventas` | Ventas + cancelar |
| GET | `/api/v1/inventario/movimientos` | Movimientos |
| POST | `/api/v1/inventario/ajustes` | Ajuste manual |
| GET | `/api/v1/reportes/*` | Reportes |
| * | `/api/v1/usuarios` | Usuarios (ADMIN) |

## V1.1 — Punto de venta (POS)

### Historias de usuario

| ID | Descripción |
|----|-------------|
| HU-V1.1-01 | POS: catálogo grid, búsqueda, categorías, carrito |
| HU-V1.1-02 | POS: cliente, vendedor, cupón, IVA 16%, notas, métodos pago |
| HU-V1.1-03 | POS: suspender / retomar / descartar venta |
| HU-V1.1-04 | Admin: clientes CRUD |
| HU-V1.1-05 | Admin: cupones CRUD + validación |
| HU-V1.1-06 | Producto: URL imagen opcional |

### Reglas de negocio V1.1

| ID | Regla |
|----|--------|
| RN-V1.1-01 | IVA 16% sobre (subtotal − descuento); total = subtotal − descuento + IVA |
| RN-V1.1-02 | Cliente por defecto: «Cliente mostrador» |
| RN-V1.1-03 | Vendedor = usuario autenticado; ADMIN puede elegir otro |
| RN-V1.1-04 | Cupón válido si activo, vigente y con usos disponibles |
| RN-V1.1-05 | Venta suspendida no descuenta stock |
| RN-V1.1-06 | Preview folio no consume secuencia |

### API V1.1 (resumen)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/v1/ventas/siguiente-folio` | Preview folio VEN |
| GET/POST | `/api/v1/ventas/suspendidas` | Borradores POS |
| * | `/api/v1/clientes` | CRUD clientes |
| * | `/api/v1/cupones` | CRUD cupones |
| POST | `/api/v1/cupones/validar` | Validar cupón |
| GET | `/api/v1/pos/vendedores` | Opciones vendedor |
| GET | `/api/v1/productos?soloActivosConStock=true` | Catálogo POS |

DDL: [sql/V3__v1_1_pos.sql](../sql/V3__v1_1_pos.sql) (espejo Flyway en `backend/.../V3__v1_1_pos.sql`).

**Nueva venta** (`/ventas/nueva`) permanece sin cambios de UX; el POS vive en `/ventas/pos`.

## Modelo de datos

Referencia: [sql/V1__schema.sql](../sql/V1__schema.sql), [ARCHITECTURE.md](ARCHITECTURE.md).

## Fuera de alcance (V1)

- Facturación electrónica / fiscal
- Terminal bancaria / POS hardware
- Multi-sucursal, e-commerce
- Reportes BI / predictivos
- Export CSV (V2)
- OAuth / SSO / MFA
- Aplicación móvil nativa

## Trazabilidad

| HU | Módulo backend | Pantalla frontend | Tests |
|----|----------------|-------------------|-------|
| HU01–03 | ProductoController | features/productos | ProductoApiTest |
| HU04, HU13–14 | VentaController | features/ventas | VentaApiTest |
| HU05–06 | CategoriaController | features/categorias | CategoriaApiTest |
| HU07–09 | ProveedorController | features/proveedores | — |
| HU10–12 | CompraController | features/compras | — |
| HU15–16 | InventarioController | features/inventario | — |
| HU17–18 | ReporteController | features/reportes | — |
| Usuarios | UsuarioController | features/usuarios | — |
| HU-V1.1-01–03 | VentaController, VentaSuspendidaController, PosController | ventas/pages/pos | ApiTest |
| HU-V1.1-04 | ClienteController | features/clientes | ApiTest |
| HU-V1.1-05 | CuponController | features/cupones | ApiTest |
