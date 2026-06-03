# DP - Sistema de Inventario y Ventas para Abarrotes

**Aprobado Stakeholder**

---

## Contenido

- [DP - Sistema de Inventario y Ventas para Abarrotes](#dp---sistema-de-inventario-y-ventas-para-abarrotes)
- [Bitácora de cambios/mejoras](#bitácora-de-cambiosmejoras)
- [Involucrados relevantes](#involucrados-relevantes)
- [Resumen ejecutivo](#resumen-ejecutivo)
- [Visión general del producto/proyecto](#visión-general-del-productoproyecto)
- [Alcance del producto/proyecto](#alcance-del-productoproyecto)
- [Funcionalidades del producto](#funcionalidades-del-producto)
- [Interfaces que incluye](#interfaces-que-incluye)
- [Prototipos](#prototipos)
- [Reglas de negocio](#reglas-de-negocio)
- [Contenido de información del producto](#contenido-de-información-del-producto)
- [Definición de reportes](#definición-de-reportes)
- [Accesibilidad de la funcionalidad](#accesibilidad-de-la-funcionalidad)
- [Contenido para Gestión del Conocimiento](#contenido-para-gestión-del-conocimiento)
- [Estrategia de propagación](#estrategia-de-propagación)
- [Anexos](#anexos)
- [Requerimientos de interfaces externas](#requerimientos-de-interfaces-externas)
- [Glosario de términos](#glosario-de-términos)
- [Firmas](#firmas)

---

## Bitácora de cambios/mejoras

| Versión | Descripción del cambio | Autor | Fecha |
|---------|------------------------|-------|-------|
| V1 | Redacción inicial del documento | Jorge Torres | 02 jun 2026 |

---

## Involucrados relevantes

| Nombre | Puesto | Departamento | Contacto |
|--------|--------|--------------|----------|
| Jorge Torres | Product Owner / Desarrollador | Tecnología | — |
| Stakeholder | Dueño / Administrador del negocio | Operación | — |
| Cajero / Encargado | Usuario operativo | Ventas | — |

---

## Resumen ejecutivo

Establecer un **Sistema de Inventario y Ventas para Abarrotes** que permita centralizar, organizar y controlar la información de productos, proveedores, compras, ventas y movimientos de inventario de una tienda pequeña o mediana.

El sistema busca reducir el uso de libretas, hojas de cálculo o registros manuales, permitiendo conocer existencias en tiempo real, registrar ventas de mostrador, controlar entradas por compra, detectar productos con bajo stock y generar información básica para la toma de decisiones del negocio.

---

## Visión general del producto/proyecto

Desarrollar un sistema web interno para administrar la operación diaria de una tienda de abarrotes, permitiendo al administrador registrar productos, categorías, proveedores, compras y ventas. El sistema actualizará automáticamente el inventario con cada entrada o salida, mantendrá historial de movimientos y permitirá consultar información clave del negocio desde listados y pantallas de detalle.

La plataforma buscará estandarizar el flujo de captura de productos y ventas, evitar errores por cálculos manuales y ofrecer visibilidad clara de la disponibilidad de mercancía, costos, precios de venta y utilidad estimada.

### Supuestos

- Permite la creación y gestión de productos, categorías, proveedores, compras, ventas y movimientos de inventario.
- Permite registrar información clave como código interno, código de barras, nombre, precio de compra, precio de venta, stock mínimo y existencia actual.
- Permite registrar ventas de mostrador de forma directa, descontando inventario automáticamente.
- Permite registrar compras a proveedor, incrementando inventario automáticamente.
- Permite consultar detalle de cada producto, proveedor, compra y venta.
- Permite aplicar baja lógica mediante cambio de estatus a Inactivo.
- Los catálogos se cargan desde la base de datos.
- Se accede al sistema mediante navegador web.
- En V1 existen dos roles: **Administrador** y **Cajero**.

### Restricciones

- No se contempla integración con facturación fiscal en V1.
- No se contempla integración con terminal bancaria en V1.
- No se contempla lector físico de código de barras como integración obligatoria; el código puede capturarse manualmente.
- No se contempla aplicación móvil nativa en V1.

---

## Alcance del producto/proyecto

El proyecto contempla el diseño y desarrollo de un **Sistema de Inventario y Ventas** enfocado en la gestión operativa de una tienda de abarrotes, con control de existencias y registro de ventas.

### Incluye

- Módulo **Productos**: alta, listado, detalle, edición y baja lógica.
- Módulo **Categorías**: alta, listado, edición y baja lógica.
- Módulo **Proveedores**: alta, listado, detalle, edición y baja lógica.
- Módulo **Compras**: registro de compra a proveedor, detalle de productos comprados y entrada de inventario.
- Módulo **Ventas**: registro de venta de mostrador, detalle de productos vendidos y salida de inventario.
- Módulo **Movimientos de inventario**: consulta de entradas, salidas y ajustes.
- Catálogos: estatus general, tipo de movimiento, método de pago y estatus de venta.
- Login básico con roles Administrador y Cajero.
- Reportes básicos de ventas del día, productos con bajo stock y movimientos de inventario.

### NO Incluye

- Facturación electrónica.
- Corte de caja avanzado con arqueos, retiros y depósitos.
- Módulo contable.
- Nómina o control de empleados.
- Integración con básculas, terminales bancarias o hardware POS.
- Aplicación móvil nativa.
- Administración multi-sucursal.
- Comercio electrónico.
- Reportes predictivos o analítica avanzada.

---

## Funcionalidades del producto

1. **Gestión de Productos** — Registro, consulta, edición y baja lógica de productos con control de precio, categoría, proveedor sugerido, código de barras y existencia.
2. **Gestión de Categorías** — Registro y administración de categorías para clasificar productos.
3. **Gestión de Proveedores** — Registro, consulta, edición y baja lógica de proveedores con datos de contacto.
4. **Gestión de Compras** — Registro de compras a proveedor con productos, cantidades, costos y actualización automática de inventario.
5. **Gestión de Ventas** — Registro de ventas de mostrador con productos, cantidades, método de pago y descuento automático de inventario.
6. **Movimientos de Inventario** — Consulta de entradas, salidas y ajustes generados por compras, ventas o correcciones manuales.
7. **Alertas de Bajo Stock** — Identificación de productos cuya existencia actual sea menor o igual al stock mínimo.
8. **Reportes Básicos** — Consulta de ventas del día, productos más vendidos y productos con bajo stock.

---

## Interfaces que incluye

### Productos

- Nuevo Producto
- Productos
- Detalle Producto

### Categorías

- Nueva Categoría
- Categorías
- Detalle Categoría

### Proveedores

- Nuevo Proveedor
- Proveedores
- Detalle Proveedor

### Compras

- Nueva Compra
- Compras
- Detalle Compra

### Ventas

- Nueva Venta
- Ventas
- Detalle Venta

### Inventario

- Movimientos de Inventario
- Ajuste Manual de Inventario
- Bajo Stock

### Reportes

- Ventas del Día
- Productos Más Vendidos
- Productos con Bajo Stock

### Catálogos

1. Catálogo estatus general
2. Catálogo tipo de movimiento
3. Catálogo método de pago
4. Catálogo estatus de venta

---

## Prototipos

### 1. Interfaz Nuevo Producto

**Funcionalidad crear un nuevo producto:**

La pantalla permite ingresar la información para registrar un producto en el sistema.

- **Título:** "Inventario/Nuevo producto"
- **Sección información general:**
  - **Código interno:** Identificador del producto. Dato requerido. Debe ser único.
  - **Código de barras:** Identificador comercial del producto. Opcional, único si se captura.
  - **Nombre:** Nombre del producto. Dato requerido.
  - **Descripción:** Descripción opcional.
  - **Categoría:** Dropdown con categorías activas. Dato requerido.
  - **Proveedor sugerido:** Dropdown con proveedores activos. Opcional.
  - **Precio compra:** Costo unitario de referencia. Dato requerido. Mayor o igual a 0.
  - **Precio venta:** Precio de venta al público. Dato requerido. Debe ser mayor que 0.
  - **Stock actual:** Existencia inicial. Dato requerido. Entero mayor o igual a 0.
  - **Stock mínimo:** Cantidad mínima recomendada. Dato requerido. Entero mayor o igual a 0.
  - **Estatus:** Activo/Inactivo. Dato requerido. Predeterminado Activo.
- **Botones:** Cancelar y Guardar.

---

### 2. Interfaz Productos

**Funcionalidad Productos:**

Pantalla para visualizar y gestionar los productos registrados.

- **Título:** "Productos"
- **Filtro de búsqueda:** Permite filtrar por nombre, código interno, código de barras, categoría o estatus.
- **Botón Nuevo:** Permite crear un nuevo producto.
- **Tabla de datos:**
  - Código interno
  - Nombre
  - Categoría
  - Precio venta
  - Stock actual
  - Stock mínimo
  - Estatus
  - Fecha registro
- Si no existen productos, se muestra el mensaje: *"¡Nada por aquí! Aún no tienes productos registrados, puedes crear el primero con el botón Nuevo."*
- Al seleccionar un registro se accede al Detalle Producto.

---

### 3. Interfaz Detalle Producto

**Funcionalidad Detalle Producto:**

Pantalla para consultar y gestionar la información completa de un producto.

- **Ruta:** Productos / [Código interno]
- **Encabezado:** Código, nombre, categoría, precio venta, stock actual y estatus.
- **Tabs:**
  - **Detalle:** Información general, precios, stock e información de control.
  - **Movimientos:** Listado de entradas, salidas y ajustes relacionados con el producto.
  - **Historial de precios:** Cambios de precio de compra y venta.
- **Acciones:**
  - Editar producto.
  - Baja lógica.
  - Ajuste manual de inventario.

---

### 4. Interfaz Nuevo Proveedor

**Funcionalidad crear un nuevo proveedor:**

- **Título:** "Compras/Nuevo proveedor"
- **Campos:**
  - Nombre comercial. Requerido.
  - Razón social. Opcional.
  - Teléfono. Opcional.
  - Email. Opcional, formato válido.
  - Contacto principal. Opcional.
  - Dirección. Opcional.
  - Estatus. Requerido, predeterminado Activo.
- **Botones:** Cancelar y Guardar.

---

### 5. Interfaz Proveedores

**Funcionalidad Proveedores:**

Pantalla de listado con tabla que incluye:

- Folio
- Nombre comercial
- Contacto principal
- Teléfono
- Email
- Estatus
- Fecha registro

Incluye filtro de búsqueda, botón Nuevo y acceso al detalle.

---

### 6. Interfaz Detalle Proveedor

**Funcionalidad Detalle Proveedor:**

- **Ruta:** Proveedores / [Folio del proveedor]
- **Encabezado:** Folio, nombre comercial, teléfono, email y estatus.
- **Tabs:**
  - **Detalle:** Información general e información de control.
  - **Productos relacionados:** Productos que tienen al proveedor como proveedor sugerido.
  - **Compras:** Compras registradas al proveedor.
- **Acciones:** Editar y baja lógica.

---

### 7. Interfaz Nueva Compra

**Funcionalidad registrar una compra a proveedor:**

La pantalla permite registrar mercancía adquirida a un proveedor.

- **Título:** "Compras/Nueva compra"
- **Campos generales:**
  - Proveedor. Requerido.
  - Fecha de compra. Requerido. Predeterminado fecha actual.
  - Referencia o nota. Opcional.
- **Detalle de productos:**
  - Producto. Requerido.
  - Cantidad. Requerida. Entero positivo.
  - Costo unitario. Requerido. Mayor o igual a 0.
  - Subtotal calculado.
- **Totales:**
  - Total de productos.
  - Total de compra.
- Al guardar:
  - Se genera folio automático.
  - Se registran los detalles.
  - Se incrementa el inventario de cada producto.
  - Se genera movimiento de inventario tipo Entrada.
- **Botones:** Cancelar, Agregar producto y Guardar.

---

### 8. Interfaz Compras

**Funcionalidad Compras:**

- **Título:** "Compras"
- **Filtros:** Proveedor, fecha inicio, fecha fin y estatus.
- **Tabla de datos:**
  - Folio
  - Proveedor
  - Fecha compra
  - Total
  - Estatus
  - Fecha registro
- Al seleccionar un registro se accede al Detalle Compra.

---

### 9. Interfaz Detalle Compra

**Funcionalidad Detalle Compra:**

- **Ruta:** Compras / [Folio de compra]
- **Encabezado:** Folio, proveedor, fecha de compra, total y estatus.
- **Detalle:** Tabla de productos comprados con cantidad, costo unitario y subtotal.
- **Acciones:**
  - Consultar.
  - Cancelar compra si no existen restricciones operativas.
- Al cancelar una compra:
  - Se cambia estatus a Cancelada.
  - Se revierte la entrada de inventario si existe stock suficiente para descontar lo ingresado.

---

### 10. Interfaz Nueva Venta

**Funcionalidad registrar una venta de mostrador:**

Pantalla para registrar productos vendidos al cliente.

- **Título:** "Ventas/Nueva venta"
- **Campos generales:**
  - Método de pago. Requerido.
  - Fecha venta. Predeterminado fecha/hora actual.
- **Detalle de productos:**
  - Producto. Requerido. Búsqueda por nombre, código interno o código de barras.
  - Cantidad. Requerida. Entero positivo.
  - Precio unitario. Se carga desde el producto, editable solo por Administrador.
  - Subtotal calculado.
- **Totales:**
  - Total de productos.
  - Total de venta.
- Al guardar:
  - Se valida stock suficiente.
  - Se genera folio automático.
  - Se registran los detalles.
  - Se descuenta inventario.
  - Se genera movimiento tipo Salida.
- **Botones:** Cancelar, Agregar producto y Cobrar.

---

### 11. Interfaz Ventas

**Funcionalidad Ventas:**

- **Título:** "Ventas"
- **Filtros:** Fecha inicio, fecha fin, método de pago, estatus.
- **Tabla de datos:**
  - Folio
  - Fecha venta
  - Método de pago
  - Total
  - Estatus
  - Registró
- Al seleccionar un registro se accede al Detalle Venta.

---

### 12. Interfaz Detalle Venta

**Funcionalidad Detalle Venta:**

- **Ruta:** Ventas / [Folio de venta]
- **Encabezado:** Folio, fecha venta, método de pago, total y estatus.
- **Detalle:** Tabla de productos vendidos con cantidad, precio unitario y subtotal.
- **Acción cancelar venta:** Cambia estatus a Cancelada, incrementa inventario y genera movimiento de reversa.

---

### 13. Interfaz Movimientos de Inventario

**Funcionalidad Movimientos de Inventario:**

Pantalla para consultar todas las entradas, salidas y ajustes.

- **Título:** "Movimientos de inventario"
- **Filtros:** Producto, tipo de movimiento, fecha inicio, fecha fin y usuario.
- **Tabla de datos:**
  - Folio movimiento
  - Producto
  - Tipo movimiento
  - Cantidad
  - Existencia anterior
  - Existencia nueva
  - Referencia
  - Fecha registro
  - Registró

---

### 14. Interfaz Ajuste Manual de Inventario

**Funcionalidad Ajuste Manual de Inventario:**

Permite corregir existencias por merma, conteo físico o ajuste operativo.

- **Título:** "Inventario/Ajuste manual"
- **Campos:**
  - Producto. Requerido.
  - Tipo de ajuste: Entrada o Salida. Requerido.
  - Cantidad. Requerida. Entero positivo.
  - Motivo. Requerido.
- Al guardar:
  - Se actualiza existencia.
  - Se genera movimiento de inventario.
  - No se permite salida si la cantidad supera el stock actual.

---

### 15. Interfaz Bajo Stock

**Funcionalidad Bajo Stock:**

Muestra productos cuya existencia actual sea menor o igual al stock mínimo.

- **Título:** "Productos con bajo stock"
- **Tabla de datos:**
  - Código interno
  - Producto
  - Categoría
  - Stock actual
  - Stock mínimo
  - Proveedor sugerido
  - Estatus

---

## Reglas de negocio

| Regla de negocio | Funcionalidad | Descripción |
|------------------|---------------|-------------|
| RN01 | Nuevo Producto | No se podrá registrar un producto con código interno duplicado. |
| RN02 | Nuevo Producto | El código de barras debe ser único cuando se capture. |
| RN03 | General | Al guardar registros transaccionales se genera folio único automático. Formatos: PROV00001, COM00001, VEN00001, MOV00001. Producto usa código interno definido por usuario. |
| RN04 | General | El folio se asigna automáticamente y no puede ser editado por el usuario. |
| RN05 | General | No se eliminan registros físicamente; se aplica baja lógica con estatus Inactivo. |
| RN06 | Nueva Compra | Al guardar una compra, el stock del producto aumenta según la cantidad comprada. |
| RN07 | Nueva Compra | Cada producto de la compra genera un movimiento de inventario tipo Entrada. |
| RN08 | Nueva Venta | No se podrá vender un producto si el stock disponible es menor a la cantidad solicitada. |
| RN09 | Nueva Venta | Al guardar una venta, el stock del producto disminuye según la cantidad vendida. |
| RN10 | Nueva Venta | Cada producto vendido genera un movimiento de inventario tipo Salida. |
| RN11 | Cancelar Venta | Al cancelar una venta, el stock se reintegra y se genera movimiento de reversa. |
| RN12 | Cancelar Compra | Al cancelar una compra, el stock se descuenta solo si existe disponibilidad suficiente para revertir la entrada. |
| RN13 | Ajuste Manual | No se permite ajuste de salida si la cantidad excede el stock actual. |
| RN14 | Formularios | Campo obligatorio vacío: borde rojo y botón Guardar/Cobrar inhabilitado. |
| RN15 | Formularios | Botón Guardar/Cobrar habilitado solo con campos obligatorios completos y válidos. |
| RN16 | Productos | Los productos inactivos no aparecen en ventas, compras ni ajustes nuevos. |
| RN17 | Catálogos | Los catálogos deben cargarse desde base de datos e implementarse como dropdowns. Cada valor guarda su ID. |
| RN18 | Seguridad | El rol Cajero solo puede registrar ventas y consultar productos; no puede modificar precios, cancelar compras ni hacer ajustes manuales. |
| RN19 | Precios | El precio de venta debe ser mayor que 0. |
| RN20 | Stock | El stock actual y stock mínimo no pueden ser negativos. |

---

## Contenido de información del producto

### Catálogos con valores predeterminados

**Catálogo estatus general:**

| ID | Valor |
|----|-------|
| 1 | Activo |
| 2 | Inactivo |

**Catálogo tipo de movimiento:**

| ID | Valor |
|----|-------|
| 1 | Entrada |
| 2 | Salida |
| 3 | Ajuste entrada |
| 4 | Ajuste salida |
| 5 | Reversa venta |
| 6 | Reversa compra |

**Catálogo método de pago:**

| ID | Valor |
|----|-------|
| 1 | Efectivo |
| 2 | Tarjeta |
| 3 | Transferencia |
| 4 | Mixto |

**Catálogo estatus de venta/compra:**

| ID | Valor |
|----|-------|
| 1 | Registrada |
| 2 | Cancelada |

### Ayuda rápida

Se incluirá ayuda contextual mediante un ícono de información en cada pantalla principal, con instrucciones breves sobre la funcionalidad.

### Plantillas de mensajes

**Mensajes de éxito:**

- "El producto se registró correctamente."
- "La compra se registró correctamente."
- "La venta se registró correctamente."
- "El inventario se actualizó correctamente."
- "Los cambios se guardaron correctamente."

**Mensajes de error:**

- "No hay stock suficiente para completar la venta."
- "El código interno ya existe."
- "El código de barras ya está registrado."
- "Complete los campos obligatorios marcados con *."
- "No se puede cancelar la compra porque no existe stock suficiente para revertirla."
- "No tienes permisos para realizar esta acción."

---

## Definición de reportes

Para V1 se contemplan reportes básicos operativos, consultables en pantalla y exportables a CSV en una versión posterior.

| Reporte | Descripción | Filtros |
|---------|-------------|---------|
| Ventas del día | Total de ventas registradas en la fecha actual. | Método de pago, estatus |
| Productos más vendidos | Lista de productos vendidos por cantidad. | Fecha inicio, fecha fin, categoría |
| Productos con bajo stock | Productos con existencia menor o igual al stock mínimo. | Categoría, proveedor |
| Movimientos de inventario | Entradas, salidas y ajustes. | Producto, tipo, fecha |

---

## Accesibilidad de la funcionalidad

- **Acceso:** A través de navegador web en escritorio y tablet.
- **Disponibilidad por versión:** Incluida en V1.
- **Autenticación:** Login con usuario y contraseña.
- **Roles:** Administrador y Cajero.
- **Disponibilidad mediante add-on:** N/A.

---

## Contenido para Gestión del Conocimiento

Para V1 se deberán crear contenidos mínimos internos:

- Guía rápida para registrar productos.
- Guía rápida para registrar ventas.
- Guía rápida para registrar compras.
- Guía rápida para hacer ajuste de inventario.
- Preguntas frecuentes sobre bajo stock y cancelaciones.

---

## Estrategia de propagación

Producto interno para operación de tienda. La difusión se realizará mediante capacitación breve al administrador y cajeros antes de iniciar operación.

---

## Anexos

- Enlace al diseño en Figma: Pendiente.
- Diagrama de modelo de entidades: ver documento EDR o MD si se genera posteriormente.
- Dump o modelo de base de datos: referencia técnica para construir entidades, relaciones e índices, sin limitar el alcance funcional si se decide evolucionarlo.

---

## Requerimientos de interfaces externas

N/A para V1. No se contemplan integraciones externas obligatorias.

Posibles integraciones futuras:

- Lector de código de barras.
- Terminal bancaria.
- Facturación electrónica.
- Sincronización multi-sucursal.
- E-commerce.

---

## Glosario de términos

| Término | Definición |
|---------|------------|
| **Producto** | Artículo vendido o comprado por la tienda. |
| **Categoría** | Clasificación de productos, como bebidas, lácteos, limpieza o abarrotes. |
| **Proveedor** | Persona o empresa que surte productos a la tienda. |
| **Compra** | Registro de entrada de mercancía adquirida a un proveedor. |
| **Venta** | Registro de salida de mercancía vendida a un cliente. |
| **Stock actual** | Cantidad disponible de un producto en inventario. |
| **Stock mínimo** | Cantidad mínima recomendada antes de considerar reabastecimiento. |
| **Movimiento de inventario** | Registro histórico de una entrada, salida, ajuste o reversa de inventario. |
| **Baja lógica** | Desactivación de un registro cambiando su estatus a Inactivo sin eliminarlo físicamente. |
| **Administrador** | Usuario con permisos completos sobre el sistema. |
| **Cajero** | Usuario operativo que registra ventas y consulta información básica. |

---

## Firmas

| Rol | Nombre | Firma | Fecha |
|-----|--------|-------|-------|
| Stakeholder | | | |
| Product Owner | Jorge Torres | | 02 jun 2026 |
