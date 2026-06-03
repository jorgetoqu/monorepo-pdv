# QA V1 — Sistema de Inventario y Ventas para Abarrotes

Checklist manual para validar V1 en navegador.

## Pre-requisitos

- [ ] `docker compose up -d` (PostgreSQL)
- [ ] `cd backend && ./gradlew bootRun`
- [ ] `cd frontend && npm start` → http://localhost:4200
- [ ] Login admin: `admin` / `admin123`
- [ ] Login cajero: `cajero` / `cajero123`

## Auth y roles

- [ ] Login exitoso redirige al shell con menú
- [ ] Cajero no ve Seguridad/Usuarios
- [ ] Cajero no puede crear categorías (403 o UI oculta)

## Productos

- [ ] Crear producto con categoría activa
- [ ] Error al duplicar código interno
- [ ] Listado con filtro búsqueda y bajo stock
- [ ] Detalle: tabs movimientos e historial precios
- [ ] Baja lógica oculta producto en nueva venta

## Compras y ventas

- [ ] Compra incrementa stock
- [ ] Venta decrementa stock; error sin stock
- [ ] Cancelar venta (admin) reintegra stock
- [ ] Cancelar compra (admin) con validación stock

## Inventario y reportes

- [ ] Ajuste manual entrada/salida
- [ ] Movimientos listados con filtros
- [ ] Bajo stock muestra productos correctos
- [ ] Ventas del día excluye canceladas

## Formularios (RN14–15)

- [ ] Campos obligatorios marcan error visual
- [ ] Guardar/Cobrar deshabilitado hasta formulario válido
