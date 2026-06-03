# Pantallas — Frontend

Sistema de Inventario y Ventas para Abarrotes. Rutas bajo shell autenticado salvo `/login`.

## Shell / layout

- **Sidebar** colapsable (toggle inferior): expandido 260px / minimizado 72px (solo iconos).
- **Menú acordeón** por sección: Inventario, Compras, Ventas, Reportes, Seguridad.
- **Usuario** en pie del sidebar con avatar, rol y cerrar sesión.
- Estilos globales: [`docs/design-system.md`](../../docs/design-system.md).

## Autenticación

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/login` | `LoginPage` | Público | Inicio de sesión con usuario y contraseña |

## Inventario

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/productos` | `ProductoListPage` | Todos | KPIs, filtros avanzados, tabla SaaS con acciones |
| `/productos/nueva` | `ProductoFormPage` | ADMIN | Alta de producto |
| `/productos/:codigo` | `ProductoDetailPage` | Todos | Detalle con tabs: Detalle, Movimientos, Historial precios |
| `/productos/:codigo/editar` | `ProductoFormPage` | ADMIN | Edición de producto |
| `/productos/:codigo/ajuste` | `ProductoAjustePage` | ADMIN | Ajuste de inventario por producto |
| `/categorias` | `CategoriaListPage` | Todos | Listado de categorías |
| `/categorias/nueva` | `CategoriaFormPage` | ADMIN | Alta de categoría |
| `/categorias/:id` | `CategoriaDetailPage` | Todos | Detalle de categoría |
| `/categorias/:id/editar` | `CategoriaFormPage` | ADMIN | Edición de categoría |
| `/inventario/movimientos` | `MovimientosListPage` | Todos | Consulta de movimientos con filtros |
| `/inventario/ajuste` | `AjusteFormPage` | ADMIN | Registro de ajuste manual |
| `/inventario/bajo-stock` | `BajoStockListPage` | Todos | Productos con stock ≤ mínimo |

## Compras

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/proveedores` | `ProveedorListPage` | Todos | Listado de proveedores |
| `/proveedores/nuevo` | `ProveedorFormPage` | ADMIN | Alta de proveedor |
| `/proveedores/:folio` | `ProveedorDetailPage` | Todos | Detalle con tabs: Detalle, Productos relacionados, Compras |
| `/proveedores/:folio/editar` | `ProveedorFormPage` | ADMIN | Edición de proveedor |
| `/compras` | `CompraListPage` | Todos | Listado con filtros: proveedor, fechas, estatus |
| `/compras/nueva` | `CompraFormPage` | ADMIN | Registro de compra con líneas (FormArray) |
| `/compras/:folio` | `CompraDetailPage` | Todos | Detalle; cancelación solo ADMIN |

## Ventas

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/ventas` | `VentaListPage` | Todos | Listado con filtros de fecha y estatus |
| `/ventas/pos` | `PosPage` | Todos | **V1.1** Punto de venta: grid, carrito, IVA, cupón, suspender |
| `/ventas/nueva` | `VentaNuevaPage` | Todos | Formulario clásico (sin cambios V1) |
| `/ventas/:folio` | `VentaDetailPage` | Todos | Detalle con desglose IVA/descuento; cancelación ADMIN |
| `/clientes` | `ClienteListPage` | Todos | Listado clientes (alta/edición ADMIN) |
| `/clientes/nuevo` | `ClienteFormPage` | ADMIN | Alta cliente |
| `/clientes/:id/editar` | `ClienteFormPage` | ADMIN | Edición cliente |
| `/cupones` | `CuponListPage` | ADMIN | Cupones de descuento |
| `/cupones/nuevo` | `CuponFormPage` | ADMIN | Alta cupón |
| `/cupones/:id/editar` | `CuponFormPage` | ADMIN | Edición cupón |

## Reportes

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/reportes/ventas-dia` | `VentasDiaPage` | Todos | Total y listado de ventas por fecha |
| `/reportes/productos-mas-vendidos` | `ProductosMasVendidosPage` | Todos | Ranking por periodo y límite |

## Seguridad

| Ruta | Componente | Roles | Descripción |
|------|------------|-------|-------------|
| `/usuarios` | `UsuarioListPage` | ADMIN | Listado de usuarios |
| `/usuarios/nuevo` | `UsuarioFormPage` | ADMIN | Alta de usuario con roles |
| `/usuarios/:id/editar` | `UsuarioFormPage` | ADMIN | Edición de usuario |

## Convenciones UI

- `ChangeDetectionStrategy.OnPush`, `inject()`, signals
- Formularios reactivos; botón Guardar deshabilitado hasta `form.valid` (RN14–15)
- Campos inválidos tocados: borde rojo vía `fieldClass`
- Componentes compartidos: `PageHeader`, `FormField`, `EntitySelect`, `Pagination`, `ConfirmModal`, `StatusBadge`, `EmptyState`
- Pipes: `currencyMx`, `dateTimeMx`
- Lazy loading con `loadComponent` / `loadChildren` en archivos `*.routes.ts`
