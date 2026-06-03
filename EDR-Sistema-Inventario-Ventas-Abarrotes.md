# Especificación de requerimientos - Sistema de Inventario y Ventas para Abarrotes

---

## Contenido

- [Especificación de requerimientos - Sistema de Inventario y Ventas para Abarrotes](#especificación-de-requerimientos---sistema-de-inventario-y-ventas-para-abarrotes)
- [Bitácora de cambios/mejoras](#bitácora-de-cambiosmejoras)
- [Involucrados relevantes](#involucrados-relevantes)
- [Objetivo del requerimiento](#objetivo-del-requerimiento)
- [Diseño de la interfaz de usuario](#diseño-de-la-interfaz-de-usuario)
- [Prototipo 1 - Funcionalidad Nuevo Producto](#prototipo-1---funcionalidad-nuevo-producto)
- [Prototipo 2 - Funcionalidad Productos](#prototipo-2---funcionalidad-productos)
- [Prototipo 3 - Detalle Producto](#prototipo-3---detalle-producto)
- [Prototipo 4 - Nueva Venta](#prototipo-4---nueva-venta)
- [Prototipos adicionales](#prototipos-adicionales)
- [Reglas de negocio](#reglas-de-negocio)
- [Restricciones técnicas](#restricciones-técnicas)
- [Documentos](#documentos)
- [Otros](#otros)
- [Firmas](#firmas)

---

## Bitácora de cambios/mejoras

| Versión | Descripción del cambio | Autor | Fecha | Fecha de actualización |
|---------|------------------------|-------|-------|------------------------|
| V1 | Redacción inicial del documento | Jorge Torres | 02 jun 2026 | 02 jun 2026 |

---

## Involucrados relevantes

| Nombre | Puesto | Departamento | Contacto |
|--------|--------|--------------|----------|
| Jorge Torres | Product Owner / Desarrollador | Tecnología | — |
| Stakeholder | Dueño / Administrador del negocio | Operación | — |
| Cajero / Encargado | Usuario operativo | Ventas | — |

---

## Objetivo del requerimiento

Desarrollar un **Sistema de Inventario y Ventas para Abarrotes** que permita centralizar la administración de productos, proveedores, compras, ventas y movimientos de inventario, resolviendo la falta de control sobre existencias, precios, entradas y salidas de mercancía.

Con ello se busca facilitar la operación diaria de la tienda, reducir errores manuales, evitar ventas sin stock, identificar productos con bajo inventario y mantener información disponible para la toma de decisiones operativas.

---

## Diseño de la interfaz de usuario

El documento incluye los diseños de interfaz de usuario descritos textualmente como referencia funcional para historias de usuario, criterios de aceptación y comportamiento esperado de las pantallas.

**Nota V1:** No existe diseño Figma para esta versión. El frontend podrá implementarse con componentes reutilizables: formularios, tablas, tabs, dropdowns, modales de confirmación, badges de estatus, componentes de búsqueda y tarjetas de resumen.

**Menú lateral del sistema:**

| Elemento | Descripción |
|----------|-------------|
| Inventario / Productos | Gestión de productos |
| Inventario / Categorías | Gestión de categorías |
| Inventario / Movimientos | Consulta de movimientos de inventario |
| Inventario / Bajo Stock | Consulta de productos con bajo stock |
| Compras / Proveedores | Gestión de proveedores |
| Compras / Compras | Registro y consulta de compras |
| Ventas / Nueva Venta | Registro de venta de mostrador |
| Ventas / Ventas | Consulta de ventas |
| Reportes / Ventas del Día | Reporte operativo de ventas |
| Seguridad / Usuarios | Gestión de usuarios, solo Administrador |

---

## Prototipo 1 - Funcionalidad Nuevo Producto

### Descripción de la interfaz

| Nombre | Formato | Origen | Especificaciones técnicas |
|--------|---------|--------|----------------------------|
| Menú lateral | Navegación | Sistema | Permite navegar entre módulos del sistema. |
| Inventario/Nuevo producto | Navegación | Sistema | Muestra la ruta de navegación actual. |
| Información general | Contenedor | Sistema | Contenedor principal donde se capturan los datos del producto. |
| Código interno | Input text | Usuario | Campo obligatorio (*). Único. Máx. 30 caracteres alfanuméricos. |
| Código de barras | Input text | Usuario | Opcional. Único si se captura. Máx. 50 caracteres. |
| Nombre | Input text | Usuario | Campo obligatorio (*). Máx. 150 caracteres. |
| Descripción | Textarea | Usuario | Opcional. Máx. 500 caracteres. |
| Categoría | Dropdown | Catálogo/BD | Campo obligatorio (*). Lista categorías activas. Guarda ID. |
| Proveedor sugerido | Dropdown | BD | Opcional. Lista proveedores activos. Guarda ID. |
| Precio compra | Input number | Usuario | Campo obligatorio (*). Decimal >= 0. |
| Precio venta | Input number | Usuario | Campo obligatorio (*). Decimal > 0. |
| Stock actual | Input number | Usuario | Campo obligatorio (*). Entero >= 0. |
| Stock mínimo | Input number | Usuario | Campo obligatorio (*). Entero >= 0. |
| Estatus | Dropdown | Catálogo | Campo obligatorio (*). Valores: Activo, Inactivo. Predeterminado Activo. |
| Cancelar | Botón | Sistema | Regresa al listado sin guardar. |
| Guardar | Botón | Sistema | Registra producto. Se habilita solo si los campos obligatorios son válidos. |

### Historias de usuario / criterios de aceptación — Nuevo Producto

| Campo | Valor |
|-------|-------|
| Épica | Gestión de productos |
| Nombre HU | HU01 - Crear nuevo producto |

**Descripción HU:**

COMO administrador del sistema  
QUIERO poder crear un nuevo producto  
PARA controlar su existencia, precio y clasificación dentro del inventario.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | DADO que me encuentre en el sistema CUANDO haya ingresado con credenciales válidas ENTONCES se mostrará el menú con los módulos Inventario, Compras, Ventas y Reportes. |
| CA02 | DADO que me encuentre en el menú CUANDO seleccione Inventario > Productos ENTONCES se mostrará la pantalla Productos. |
| CA03 | DADO que me encuentre en Productos CUANDO seleccione el botón Nuevo ENTONCES se mostrará la pantalla "Inventario/Nuevo producto". |
| CA04 | DADO que me encuentre en el formulario CUANDO capture el producto ENTONCES el sistema permitirá ingresar código interno, código de barras, nombre, descripción, categoría, proveedor sugerido, precios, stock y estatus. |
| CA05 | DADO que deje un campo obligatorio vacío o inválido CUANDO intente guardar ENTONCES el borde del campo se marcará en rojo y el botón Guardar permanecerá inhabilitado. |
| CA06 | DADO que ingrese un código interno ya registrado CUANDO intente guardar ENTONCES el sistema mostrará error "El código interno ya existe". |
| CA07 | DADO que ingrese un código de barras ya registrado CUANDO intente guardar ENTONCES el sistema mostrará error "El código de barras ya está registrado". |
| CA08 | DADO que ingrese información válida CUANDO seleccione Guardar ENTONCES se registrará el producto y aparecerá en el listado. |
| CA09 | DADO que seleccione Cancelar ENTONCES regresará al listado sin guardar cambios. |

---

## Prototipo 2 - Funcionalidad Productos

### Descripción de la interfaz

| Nombre | Formato | Origen | Especificaciones técnicas |
|--------|---------|--------|----------------------------|
| Productos | Etiqueta | Sistema | Título de la pantalla. |
| Filtro búsqueda | Input text | Usuario | Permite filtrar por nombre, código interno, código de barras o categoría. |
| Filtro estatus | Dropdown | Catálogo | Permite filtrar por Activo/Inactivo. |
| Filtro bajo stock | Checkbox/Switch | Usuario | Permite mostrar solo productos con stock actual <= stock mínimo. |
| Tabla de datos | Tabla | Sistema | Columnas: Código, Nombre, Categoría, Precio venta, Stock actual, Stock mínimo, Estatus, Fecha registro. |
| Badge stock | Badge | Sistema | Muestra alerta visual si el producto está en bajo stock. |
| Mensaje vacío | Texto | Sistema | Si no hay registros, muestra mensaje de listado vacío. |
| Nuevo | Botón | Sistema | Redirige a Nuevo Producto. |
| Acciones fila | Iconos | Sistema | Ver detalle, editar, baja lógica. |

### Historias de usuario / criterios de aceptación — Listado de Productos

| Campo | Valor |
|-------|-------|
| Épica | Gestión de productos |
| Nombre HU | HU02 - Listado de productos |

**Descripción HU:**

COMO administrador o cajero  
QUIERO visualizar el listado de productos  
PARA consultar existencias, precios y disponibilidad.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | DADO que me encuentre en Inventario > Productos ENTONCES se mostrará una tabla con los productos registrados. |
| CA02 | DADO que no existan productos CUANDO cargue la pantalla ENTONCES se mostrará el mensaje: "¡Nada por aquí! Aún no tienes productos registrados, puedes crear el primero con el botón Nuevo." |
| CA03 | DADO que ingrese texto en el filtro de búsqueda ENTONCES la tabla mostrará solo productos coincidentes. |
| CA04 | DADO que active el filtro Bajo Stock ENTONCES se mostrarán productos con stock actual menor o igual al stock mínimo. |
| CA05 | DADO que seleccione un producto ENTONCES se mostrará la pantalla Detalle Producto. |
| CA06 | DADO que el usuario tenga rol Cajero ENTONCES podrá consultar productos, pero no editar, desactivar ni ajustar inventario. |

---

## Prototipo 3 - Detalle Producto

### Descripción de la interfaz

| Nombre | Formato | Origen | Especificaciones técnicas |
|--------|---------|--------|----------------------------|
| [Nombre Producto / Código] | Etiqueta | Sistema | Encabezado principal con código interno. |
| Resumen | View | Sistema | Código, nombre, categoría, precio venta, stock actual, estatus. |
| Tabs | Tabs | Sistema | Pestañas: Detalle, Movimientos, Historial de precios. |
| Información general | Sección | Sistema | Código, nombre, descripción, categoría, proveedor, estatus. |
| Información de precios | Sección | Sistema | Precio compra y precio venta. |
| Información de stock | Sección | Sistema | Stock actual, stock mínimo e indicador bajo stock. |
| Información control | Sección | Sistema | Fecha registro, registró, última modificación, modificó. |
| Tab Movimientos | Tabla | Sistema | Movimientos relacionados con el producto. |
| Tab Historial precios | Tabla | Sistema | Cambios de precio con fecha y usuario. |
| Editar | Icono/Botón | Sistema | Permite modificar datos del producto. |
| Eliminar | Icono/Botón | Sistema | Baja lógica. |
| Ajustar inventario | Botón | Sistema | Abre formulario de ajuste manual. |

### Historias de usuario / criterios de aceptación — Detalle Producto

| Campo | Valor |
|-------|-------|
| Épica | Gestión de productos |
| Nombre HU | HU03 - Detalle Producto |

**Descripción HU:**

COMO administrador  
QUIERO visualizar el detalle completo de un producto  
PARA consultar su información, movimientos e historial de cambios.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | DADO que seleccione un producto del listado ENTONCES se mostrará el detalle con información general, precios, stock y control. |
| CA02 | DADO que navegue al tab Movimientos ENTONCES se mostrarán entradas, salidas, ajustes y reversas del producto. |
| CA03 | DADO que navegue al tab Historial de precios ENTONCES se mostrarán cambios de precio registrados. |
| CA04 | DADO que seleccione Editar ENTONCES podrá modificar información permitida del producto. |
| CA05 | DADO que cambie precio de compra o venta ENTONCES se guardará un registro en historial de precios. |
| CA06 | DADO que seleccione baja lógica ENTONCES el sistema solicitará confirmación. |
| CA07 | DADO que confirme la baja lógica ENTONCES el estatus cambiará a Inactivo y el producto no aparecerá en ventas, compras ni ajustes nuevos. |

---

## Prototipo 4 - Nueva Venta

### Descripción de la interfaz

| Nombre | Formato | Origen | Especificaciones técnicas |
|--------|---------|--------|----------------------------|
| Ventas/Nueva venta | Navegación | Sistema | Ruta de navegación actual. |
| Método de pago | Dropdown | Catálogo | Campo obligatorio (*). Valores activos del catálogo. |
| Buscador de producto | Search/Autocomplete | Usuario/BD | Busca por nombre, código interno o código de barras. Solo productos activos. |
| Cantidad | Input number | Usuario | Campo obligatorio (*). Entero positivo. |
| Precio unitario | Input number | BD/Usuario | Se carga desde producto. Editable solo por Administrador. |
| Agregar producto | Botón | Sistema | Agrega producto al detalle de la venta. |
| Tabla detalle | Tabla | Sistema | Producto, cantidad, precio unitario, subtotal y acción quitar. |
| Total productos | Etiqueta | Sistema | Suma de cantidades. |
| Total venta | Etiqueta | Sistema | Suma de subtotales. |
| Cancelar | Botón | Sistema | Regresa al listado sin guardar. |
| Cobrar | Botón | Sistema | Registra la venta y descuenta inventario. |

### Historias de usuario / criterios de aceptación — Nueva Venta

| Campo | Valor |
|-------|-------|
| Épica | Gestión de ventas |
| Nombre HU | HU04 - Registrar nueva venta |

**Descripción HU:**

COMO cajero o administrador  
QUIERO registrar una venta de mostrador  
PARA descontar inventario y conservar el historial de productos vendidos.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | DADO que me encuentre en Ventas > Nueva Venta ENTONCES se mostrará el formulario vacío de venta. |
| CA02 | DADO que busque un producto ENTONCES el sistema permitirá encontrarlo por nombre, código interno o código de barras. |
| CA03 | DADO que seleccione un producto ENTONCES se cargará su precio de venta y stock disponible. |
| CA04 | DADO que capture una cantidad mayor al stock disponible ENTONCES el sistema mostrará error "No hay stock suficiente para completar la venta". |
| CA05 | DADO que agregue varios productos ENTONCES se calculará el total de productos y total de venta. |
| CA06 | DADO que seleccione Cobrar con información válida ENTONCES se generará folio de venta, se registrará detalle, se descontará inventario y se generarán movimientos tipo Salida. |
| CA07 | DADO que seleccione Cancelar ENTONCES regresará al listado de ventas sin guardar. |
| CA08 | DADO que el usuario sea Cajero ENTONCES no podrá modificar el precio unitario. |

---

## Prototipos adicionales

Las siguientes historias de usuario siguen la misma estructura de campos, validaciones y flujos CRUD descritos en los prototipos principales.

---

### HU05 - Crear nueva categoría

| Campo | Valor |
|-------|-------|
| Épica | Gestión de categorías |

**Campos del formulario:**

| Nombre | Formato | Obligatorio | Especificación |
|--------|---------|-------------|----------------|
| Nombre | Input text | Sí | Único, máx. 100 caracteres |
| Descripción | Textarea | No | Máx. 300 caracteres |
| Estatus | Dropdown | Sí | Activo predeterminado |

**Descripción HU:** COMO administrador QUIERO crear categorías PARA clasificar los productos.

**Criterios de aceptación:** Nombre único. Mensaje de éxito al guardar. No aparece en dropdowns si está inactiva.

---

### HU06 - Listado de categorías

| Campo | Valor |
|-------|-------|
| Épica | Gestión de categorías |

**Columnas tabla:** ID, Nombre, Descripción, Estatus, Fecha registro.

**Descripción HU:** COMO administrador QUIERO consultar categorías PARA administrar la clasificación de productos.

---

### HU07 - Crear nuevo proveedor

| Campo | Valor |
|-------|-------|
| Épica | Gestión de proveedores |

**Campos del formulario:**

| Nombre | Formato | Obligatorio | Especificación |
|--------|---------|-------------|----------------|
| Nombre comercial | Input text | Sí | Máx. 150 caracteres |
| Razón social | Input text | No | Máx. 200 caracteres |
| Teléfono | Input text | No | Máx. 20 caracteres |
| Email | Input email | No | Formato válido |
| Contacto principal | Input text | No | Máx. 150 caracteres |
| Dirección | Textarea | No | Máx. 300 caracteres |
| Estatus | Dropdown | Sí | Activo predeterminado |

**Descripción HU:** COMO administrador QUIERO crear proveedores PARA registrar quién surte mercancía al negocio.

**Criterios de aceptación:** Folio autogenerado PROV00001. Mensaje de éxito al guardar.

---

### HU08 - Listado de proveedores

| Campo | Valor |
|-------|-------|
| Épica | Gestión de proveedores |

**Columnas tabla:** Folio, Nombre comercial, Contacto, Teléfono, Email, Estatus, Fecha registro.

**Descripción HU:** COMO administrador QUIERO ver el listado de proveedores PARA consultar y gestionar información de contacto.

---

### HU09 - Detalle proveedor

| Campo | Valor |
|-------|-------|
| Épica | Gestión de proveedores |

**Tabs:** Detalle, Productos relacionados, Compras.

**Descripción HU:** COMO administrador QUIERO ver el detalle de proveedor PARA consultar sus productos y compras registradas.

**Criterios de aceptación:** No aparece en nuevas compras si está inactivo.

---

### HU10 - Registrar nueva compra

| Campo | Valor |
|-------|-------|
| Épica | Gestión de compras |

**Campos del formulario:**

| Nombre | Formato | Obligatorio | Especificación |
|--------|---------|-------------|----------------|
| Proveedor | Dropdown | Sí | Proveedores activos |
| Fecha compra | Date | Sí | Predeterminado fecha actual |
| Referencia | Input text | No | Máx. 100 caracteres |
| Producto | Search/Dropdown | Sí | Productos activos |
| Cantidad | Input number | Sí | Entero positivo |
| Costo unitario | Input number | Sí | Decimal >= 0 |

**Descripción HU:** COMO administrador QUIERO registrar compras PARA incrementar inventario de productos.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Al guardar se genera folio COM00001. |
| CA02 | Se inserta encabezado y detalle de compra. |
| CA03 | Se incrementa el stock de cada producto. |
| CA04 | Se genera movimiento de inventario tipo Entrada por cada producto. |
| CA05 | La operación debe ejecutarse de forma transaccional. |

---

### HU11 - Listado de compras

| Campo | Valor |
|-------|-------|
| Épica | Gestión de compras |

**Columnas tabla:** Folio, Proveedor, Fecha compra, Total, Estatus, Fecha registro.

**Filtros:** Proveedor, fecha inicio, fecha fin, estatus.

**Descripción HU:** COMO administrador QUIERO consultar compras PARA revisar entradas de mercancía.

---

### HU12 - Detalle y cancelación de compra

| Campo | Valor |
|-------|-------|
| Épica | Gestión de compras |

**Descripción HU:** COMO administrador QUIERO consultar y cancelar una compra PARA corregir registros cuando sea necesario.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Muestra folio, proveedor, fecha, total y productos comprados. |
| CA02 | Botón Cancelar compra solicita confirmación. |
| CA03 | Al cancelar se cambia estatus a Cancelada. |
| CA04 | Al cancelar se descuenta inventario de los productos comprados. |
| CA05 | No se puede cancelar si algún producto no tiene stock suficiente para revertir la entrada. |
| CA06 | No se puede cancelar una compra ya cancelada. |

---

### HU13 - Listado de ventas

| Campo | Valor |
|-------|-------|
| Épica | Gestión de ventas |

**Columnas tabla:** Folio, Fecha venta, Método de pago, Total, Estatus, Registró.

**Filtros:** Fecha inicio, fecha fin, método de pago, estatus.

**Descripción HU:** COMO administrador o cajero QUIERO consultar ventas PARA revisar operaciones registradas.

---

### HU14 - Detalle y cancelación de venta

| Campo | Valor |
|-------|-------|
| Épica | Gestión de ventas |

**Descripción HU:** COMO administrador QUIERO consultar y cancelar una venta PARA corregir una operación y reintegrar inventario.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Muestra folio, fecha, método de pago, total y productos vendidos. |
| CA02 | Botón Cancelar venta solicita confirmación. |
| CA03 | Al cancelar se cambia estatus a Cancelada. |
| CA04 | Al cancelar se incrementa inventario por cada producto vendido. |
| CA05 | Se genera movimiento de inventario tipo Reversa venta. |
| CA06 | No se puede cancelar una venta ya cancelada. |
| CA07 | El rol Cajero no puede cancelar ventas si la política del negocio lo restringe. |

---

### HU15 - Movimientos de inventario

| Campo | Valor |
|-------|-------|
| Épica | Gestión de inventario |

**Columnas tabla:** Folio, Producto, Tipo movimiento, Cantidad, Existencia anterior, Existencia nueva, Referencia, Fecha registro, Registró.

**Filtros:** Producto, tipo movimiento, fecha inicio, fecha fin, usuario.

**Descripción HU:** COMO administrador QUIERO consultar movimientos PARA auditar entradas, salidas y ajustes de inventario.

---

### HU16 - Ajuste manual de inventario

| Campo | Valor |
|-------|-------|
| Épica | Gestión de inventario |

**Descripción HU:** COMO administrador QUIERO ajustar manualmente el inventario PARA corregir diferencias por merma, conteo físico o errores operativos.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Permite seleccionar producto activo. |
| CA02 | Permite indicar tipo de ajuste Entrada o Salida. |
| CA03 | Cantidad debe ser entero positivo. |
| CA04 | Motivo es obligatorio. |
| CA05 | Si el ajuste es salida, no permite cantidad mayor al stock actual. |
| CA06 | Al guardar actualiza stock y genera movimiento de inventario. |

---

### HU17 - Productos con bajo stock

| Campo | Valor |
|-------|-------|
| Épica | Reportes operativos |

**Descripción HU:** COMO administrador QUIERO consultar productos con bajo stock PARA decidir qué mercancía reabastecer.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Muestra productos con stock actual <= stock mínimo. |
| CA02 | Permite filtrar por categoría y proveedor sugerido. |
| CA03 | Muestra stock actual, stock mínimo y proveedor sugerido. |

---

### HU18 - Reporte ventas del día

| Campo | Valor |
|-------|-------|
| Épica | Reportes operativos |

**Descripción HU:** COMO administrador QUIERO consultar ventas del día PARA conocer el ingreso operativo registrado.

**Criterios de aceptación:**

| ID | Criterio |
|----|----------|
| CA01 | Muestra total vendido del día actual. |
| CA02 | Muestra cantidad de ventas registradas. |
| CA03 | Permite filtrar por método de pago. |
| CA04 | Excluye ventas canceladas del total principal. |

---

## Reglas de negocio

| Regla de negocio | Funcionalidad | Descripción |
|------------------|---------------|-------------|
| RN01 | Nuevo Producto | No se podrá registrar un producto con código interno duplicado. |
| RN02 | Nuevo Producto | El código de barras debe ser único cuando se capture. |
| RN03 | General | Al guardar registros transaccionales se genera folio único automático. Formatos: PROV00001, COM00001, VEN00001, MOV00001. Producto usa código interno definido por usuario. |
| RN04 | General | El folio se asigna automáticamente y no puede ser editado por el usuario. |
| RN05 | General | No se eliminan registros físicamente; baja lógica con estatus Inactivo. |
| RN06 | Nueva Compra | Al guardar una compra, el stock del producto aumenta según la cantidad comprada. |
| RN07 | Nueva Compra | Cada producto de la compra genera movimiento de inventario tipo Entrada. |
| RN08 | Nueva Venta | No se podrá vender producto si el stock disponible es menor a la cantidad solicitada. |
| RN09 | Nueva Venta | Al guardar una venta, el stock del producto disminuye según la cantidad vendida. |
| RN10 | Nueva Venta | Cada producto vendido genera movimiento de inventario tipo Salida. |
| RN11 | Cancelar Venta | Al cancelar una venta, el stock se reintegra y se genera movimiento de reversa. |
| RN12 | Cancelar Compra | Al cancelar una compra, el stock se descuenta solo si existe disponibilidad suficiente para revertir la entrada. |
| RN13 | Ajuste Manual | No se permite ajuste de salida si la cantidad excede el stock actual. |
| RN14 | Formularios | Campo obligatorio vacío: borde rojo y botón Guardar/Cobrar inhabilitado. |
| RN15 | Formularios | Botón Guardar/Cobrar habilitado solo con campos obligatorios completos y válidos. |
| RN16 | Productos | Los productos inactivos no aparecen en ventas, compras ni ajustes nuevos. |
| RN17 | Catálogos | Los catálogos deben cargarse desde base de datos e implementarse como select/dropdown. |
| RN18 | Seguridad | Cajero no puede modificar precios, cancelar compras ni hacer ajustes manuales. |
| RN19 | Precios | Precio de venta debe ser mayor que 0. |
| RN20 | Stock | Stock actual y stock mínimo no pueden ser negativos. |
| RN21 | Detalle venta | El subtotal se calcula como cantidad * precio unitario. |
| RN22 | Detalle compra | El subtotal se calcula como cantidad * costo unitario. |
| RN23 | Venta | No se permite guardar una venta sin al menos un producto. |
| RN24 | Compra | No se permite guardar una compra sin al menos un producto. |

---

## Restricciones técnicas

### Stack sugerido

| Capa | Tecnología sugerida |
|------|---------------------|
| Frontend | React o Angular moderno |
| Backend | Java 21 + Spring Boot |
| API | REST |
| Seguridad | Spring Security + JWT |
| Base de datos | PostgreSQL |
| ORM | Spring Data JPA / Hibernate |
| Migraciones | Flyway o Liquibase |
| Contenedores | Docker / Docker Compose |
| Documentación API | OpenAPI / Swagger |

### Arquitectura sugerida

```text
[SPA Web] ←→ [Spring Boot REST API] ←→ [PostgreSQL]
                    ↓
             [Spring Security JWT]
                    ↓
            [Servicios transaccionales]
```

### Consideraciones técnicas generales

- Aplicar separación por capas: controller, service, repository, DTO, mapper y domain/model.
- Las operaciones de compra, venta, cancelación y ajuste deben ser transaccionales.
- No confiar únicamente en validaciones frontend; repetir reglas críticas en backend.
- Usar paginación en listados.
- Usar filtros en backend para productos, compras, ventas y movimientos.
- Proteger endpoints por rol.
- Registrar auditoría básica: fecha_registro, registro_por, ultima_modificacion, modificado_por.
- Evitar eliminación física de registros operativos.
- Preparar índices para filtros frecuentes.

### Endpoints REST sugeridos

| Endpoint | Métodos | Uso |
|----------|---------|-----|
| `/api/v1/auth/login` | POST | Autenticación |
| `/api/v1/productos` | GET, POST | Listado y creación |
| `/api/v1/productos/{codigo}` | GET, PUT | Detalle y actualización |
| `/api/v1/productos/{codigo}/estatus` | PATCH | Baja lógica / reactivación |
| `/api/v1/categorias` | GET, POST | Listado y creación |
| `/api/v1/categorias/{id}` | GET, PUT | Detalle y actualización |
| `/api/v1/proveedores` | GET, POST | Listado y creación |
| `/api/v1/proveedores/{folio}` | GET, PUT | Detalle y actualización |
| `/api/v1/compras` | GET, POST | Listado y registro |
| `/api/v1/compras/{folio}` | GET | Detalle de compra |
| `/api/v1/compras/{folio}/cancelar` | PATCH | Cancelación de compra |
| `/api/v1/ventas` | GET, POST | Listado y registro |
| `/api/v1/ventas/{folio}` | GET | Detalle de venta |
| `/api/v1/ventas/{folio}/cancelar` | PATCH | Cancelación de venta |
| `/api/v1/inventario/movimientos` | GET | Consulta de movimientos |
| `/api/v1/inventario/ajustes` | POST | Ajuste manual |
| `/api/v1/reportes/bajo-stock` | GET | Productos con bajo stock |
| `/api/v1/reportes/ventas-dia` | GET | Ventas del día |
| `/api/v1/catalogos/{tipo}` | GET | Catálogos activos |

### Consideraciones técnicas por módulo

**Productos / Categorías / Proveedores:**

- Campos de catálogo implementados como select/dropdown.
- Cada valor seleccionado guarda su ID en base de datos.
- Validar duplicados desde backend.
- Aplicar baja lógica, no eliminación física.

**Compras:**

- Operación transaccional: crear compra + detalle + incrementar stock + crear movimientos.
- Cancelación transaccional: cambiar estatus + revertir stock + crear movimientos de reversa.
- Validar que existan productos activos.

**Ventas:**

- Operación transaccional: crear venta + detalle + descontar stock + crear movimientos.
- Validar stock suficiente por producto.
- Bloquear edición de precio para rol Cajero.
- Cancelación transaccional: cambiar estatus + reintegrar stock + crear movimientos de reversa.

**Inventario:**

- Movimientos no deben editarse manualmente.
- Ajustes manuales deben requerir motivo.
- Todo ajuste debe guardar existencia anterior y existencia nueva.

### Modelo de datos sugerido

| Entidad | Identificador | Relaciones |
|---------|---------------|------------|
| Producto | codigo_interno (String) | ManyToOne → Categoria, Proveedor; OneToMany → MovimientoInventario |
| Categoria | id (Long) | OneToMany → Producto |
| Proveedor | folio (String) | OneToMany → Producto, Compra |
| Compra | folio (String) | ManyToOne → Proveedor; OneToMany → DetalleCompra |
| DetalleCompra | id (Long) | ManyToOne → Compra, Producto |
| Venta | folio (String) | ManyToOne → MetodoPago; OneToMany → DetalleVenta |
| DetalleVenta | id (Long) | ManyToOne → Venta, Producto |
| MovimientoInventario | folio (String) | ManyToOne → Producto, TipoMovimiento |
| Usuario | id (Long) | Autenticación y auditoría |
| SecuenciaFolio | entidad (String) | Generación de folios |

### Tablas sugeridas

| Tabla | Propósito |
|-------|-----------|
| `producto` | Productos del inventario |
| `categoria` | Clasificación de productos |
| `proveedor` | Proveedores de mercancía |
| `compra` | Encabezado de compras |
| `detalle_compra` | Productos comprados |
| `venta` | Encabezado de ventas |
| `detalle_venta` | Productos vendidos |
| `movimiento_inventario` | Entradas, salidas, ajustes y reversas |
| `cat_estatus_general` | Activo/Inactivo |
| `cat_tipo_movimiento` | Entrada, salida, ajuste, reversa |
| `cat_metodo_pago` | Efectivo, tarjeta, transferencia, mixto |
| `cat_estatus_operacion` | Registrada, cancelada |
| `usuario` | Usuarios del sistema |
| `rol` | Roles del sistema |
| `usuario_rol` | Relación usuario-rol |
| `secuencia_folio` | Folios consecutivos |

### Índices recomendados

| Índice | Tabla | Columna(s) | Propósito |
|--------|-------|------------|-----------|
| `idx_producto_nombre` | producto | nombre | Búsqueda de productos |
| `idx_producto_codigo_barras` | producto | codigo_barras | Búsqueda por escaneo/captura |
| `idx_producto_categoria` | producto | categoria_id | Filtro por categoría |
| `idx_producto_estatus` | producto | estatus_id | Dropdowns y listados |
| `idx_producto_stock` | producto | stock_actual, stock_minimo | Reporte bajo stock |
| `idx_compra_proveedor` | compra | proveedor_folio | Filtro compras |
| `idx_compra_fecha` | compra | fecha_compra | Filtro por fecha |
| `idx_venta_fecha` | venta | fecha_venta | Reportes de venta |
| `idx_venta_metodo_pago` | venta | metodo_pago_id | Filtro por método de pago |
| `idx_movimiento_producto` | movimiento_inventario | producto_codigo | Auditoría por producto |
| `idx_movimiento_fecha` | movimiento_inventario | fecha_registro | Consulta por fechas |

### Restricciones recomendadas

| Regla | Implementación |
|-------|----------------|
| Código interno único | `UNIQUE(producto.codigo_interno)` |
| Código de barras único cuando exista | Índice único parcial donde `codigo_barras IS NOT NULL` |
| Stock no negativo | `CHECK(stock_actual >= 0)` |
| Precio venta válido | `CHECK(precio_venta > 0)` |
| Precio compra válido | `CHECK(precio_compra >= 0)` |
| Cantidad detalle positiva | `CHECK(cantidad > 0)` |
| Subtotal no negativo | `CHECK(subtotal >= 0)` |

---

## Documentos

| Documento | Descripción |
|-----------|-------------|
| DP-Sistema-Inventario-Ventas-Abarrotes.md | Descripción de Producto. Define visión, alcance, prototipos funcionales y reglas de negocio. |
| EDR-Sistema-Inventario-Ventas-Abarrotes.md | Este documento. Especificación técnica con HUs y criterios de aceptación. |
| MD-Sistema-Inventario-Ventas-Abarrotes.md | Pendiente. Modelo de datos relacional completo si se decide generar. |

---

## Otros

- **Diseño Figma:** Pendiente para V1.
- **Diagrama de arquitectura:** SPA Web ↔ Spring Boot ↔ PostgreSQL.
- **Diagrama entidad-relación:** Producto → Movimientos; Producto → Detalles de compra/venta; Compra → Proveedor; Venta → Método de pago.
- **Dump de BD:** Puede usarse como referencia técnica para nombres, relaciones, catálogos e índices, pero el alcance funcional lo define este EDR.

---

## Firmas

| Rol | Nombre | Firma | Fecha |
|-----|--------|-------|-------|
| Stakeholder | | | |
| Product Owner | Jorge Torres | | 02 jun 2026 |
