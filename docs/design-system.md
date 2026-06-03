# Design system — Sistema Inventario Abarrotes

Tokens y patrones UI. Implementación en [`frontend/src/styles.scss`](../frontend/src/styles.scss).

## Paleta

| Token | Valor | Uso |
|-------|-------|-----|
| `primary` | `#2563EB` | Botones, enlaces activos, acento sidebar |
| `primary-light` | `#EFF6FF` | Fondo ítem activo, hover suave |
| `background` | `#F3F4F6` | Fondo área principal |
| `surface` | `#FFFFFF` | Sidebar, cards, tablas |
| `success` / `success-light` | `#16A34A` / `#DCFCE7` | Estatus activo, stock OK |
| `warning` / `warning-light` | `#D97706` / `#FEF3C7` | Bajo stock |
| `purple` / `purple-light` | `#7C3AED` / `#EDE9FE` | KPI valor inventario |
| `info` / `info-light` | `#0284C7` / `#E0F2FE` | KPI categorías |

## Layout

| Token | Valor |
|-------|-------|
| `--sidebar-width` | `260px` expandido |
| `--sidebar-width-collapsed` | `72px` minimizado |
| `--radius-lg` | `0.75rem` cards |
| `--shadow-sm` | sombra sutil cards |

### Sidebar

- **Toggle:** botón inferior colapsa a solo iconos; estado en `localStorage`.
- **Acordeón:** grupos Inventario, Compras, Ventas, Reportes, Seguridad con submenú desplegable.
- **Colapsado:** muestra iconos de cada opción con `title` tooltip.
- **Móvil:** overlay + backdrop; toggle en header.

Servicio: `core/layout/layout.service.ts`.

## Tipografía

Fuente **Inter**. Título página `1.625rem` / 700. Cuerpo `0.875rem`.

## Componentes

| Componente | Uso |
|------------|-----|
| `PageHeader` | Título, subtítulo, acciones |
| `StatCard` | KPIs (`iconName` → PrimeIcons) |
| `FormField` | Label + input + error |
| `EntitySelect` | Select filtrable (PrimeNG) |
| `Pagination` | Pie de tabla (`p-paginator`) |
| `ConfirmModal` | Acciones destructivas (`p-dialog`) |
| `StatusBadge` | Pills (`p-tag`) |
| `app-ui-icon` | Iconos PrimeIcons semánticos |
| `app-ui-button` | Botones estándar (`p-button`) |

## PrimeNG

- Preset: `core/primeng/abarrotes.preset.ts` (primary `#2563EB`)
- Iconos: `shared/icons/app-icons.ts` → `app-ui-icon`
- Regla Cursor: `frontend/.cursor/rules/primeng-ui.mdc`

## Patrones globales

- **Filter toolbar:** barra blanca con búsqueda, selects, checkbox y "Limpiar filtros".
- **Data table:** cabecera gris, filas hover, acciones con `btn--icon`.
- **Botón primario:** `+ Nuevo …` en header de listados CRUD.

## Patrón POS (V1.1)

- Layout 2 columnas: catálogo (`pos-grid`) + carrito sticky (`pos-cart`).
- Búsqueda con foco automático; Enter agrega por código/barras.
- Chips de categoría (`pos-chip`); tarjetas producto con imagen o placeholder.
- Totales: subtotal, cupón, IVA 16%, total (`pos-totals`).
- Referencia: `features/ventas/pages/pos/`.

## Reglas

- Variables CSS `--color-*`; no hex inline en componentes.
- Cambios visuales no alteran reglas de negocio.
- Responsive: sidebar fijo en móvil, colapsable en escritorio.
