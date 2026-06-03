-- V1 Schema — Sistema Inventario y Ventas Abarrotes
-- Referencia: EDR + DP

CREATE TABLE cat_estatus_general (
    id SMALLINT PRIMARY KEY,
    valor VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE cat_tipo_movimiento (
    id SMALLINT PRIMARY KEY,
    valor VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE cat_metodo_pago (
    id SMALLINT PRIMARY KEY,
    valor VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE cat_estatus_operacion (
    id SMALLINT PRIMARY KEY,
    valor VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE rol (
    id SMALLINT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE usuario (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_general(id),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50),
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE usuario_rol (
    usuario_id BIGINT NOT NULL REFERENCES usuario(id),
    rol_id SMALLINT NOT NULL REFERENCES rol(id),
    PRIMARY KEY (usuario_id, rol_id)
);

CREATE TABLE secuencia_folio (
    entidad VARCHAR(30) PRIMARY KEY,
    ultimo_valor BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE categoria (
    id BIGSERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(300),
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_general(id),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50),
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE proveedor (
    folio VARCHAR(20) PRIMARY KEY,
    nombre_comercial VARCHAR(150) NOT NULL,
    razon_social VARCHAR(200),
    telefono VARCHAR(20),
    email VARCHAR(150),
    contacto_principal VARCHAR(150),
    direccion VARCHAR(300),
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_general(id),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50),
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE producto (
    codigo_interno VARCHAR(30) PRIMARY KEY,
    codigo_barras VARCHAR(50) UNIQUE,
    nombre VARCHAR(150) NOT NULL,
    descripcion VARCHAR(500),
    categoria_id BIGINT NOT NULL REFERENCES categoria(id),
    proveedor_folio VARCHAR(20) REFERENCES proveedor(folio),
    precio_compra NUMERIC(12, 2) NOT NULL CHECK (precio_compra >= 0),
    precio_venta NUMERIC(12, 2) NOT NULL CHECK (precio_venta > 0),
    stock_actual INTEGER NOT NULL DEFAULT 0 CHECK (stock_actual >= 0),
    stock_minimo INTEGER NOT NULL DEFAULT 0 CHECK (stock_minimo >= 0),
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_general(id),
    version BIGINT NOT NULL DEFAULT 0,
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50),
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE historial_precio (
    id BIGSERIAL PRIMARY KEY,
    producto_codigo VARCHAR(30) NOT NULL REFERENCES producto(codigo_interno),
    precio_compra_anterior NUMERIC(12, 2),
    precio_compra_nuevo NUMERIC(12, 2),
    precio_venta_anterior NUMERIC(12, 2),
    precio_venta_nuevo NUMERIC(12, 2),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50) NOT NULL
);

CREATE TABLE compra (
    folio VARCHAR(20) PRIMARY KEY,
    proveedor_folio VARCHAR(20) NOT NULL REFERENCES proveedor(folio),
    fecha_compra DATE NOT NULL,
    referencia VARCHAR(100),
    total NUMERIC(14, 2) NOT NULL CHECK (total >= 0),
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_operacion(id),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE detalle_compra (
    id BIGSERIAL PRIMARY KEY,
    compra_folio VARCHAR(20) NOT NULL REFERENCES compra(folio),
    producto_codigo VARCHAR(30) NOT NULL REFERENCES producto(codigo_interno),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    costo_unitario NUMERIC(12, 2) NOT NULL CHECK (costo_unitario >= 0),
    subtotal NUMERIC(14, 2) NOT NULL CHECK (subtotal >= 0)
);

CREATE TABLE venta (
    folio VARCHAR(20) PRIMARY KEY,
    fecha_venta TIMESTAMP NOT NULL,
    metodo_pago_id SMALLINT NOT NULL REFERENCES cat_metodo_pago(id),
    total NUMERIC(14, 2) NOT NULL CHECK (total >= 0),
    estatus_id SMALLINT NOT NULL REFERENCES cat_estatus_operacion(id),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50) NOT NULL,
    ultima_modificacion TIMESTAMP,
    modificado_por VARCHAR(50)
);

CREATE TABLE detalle_venta (
    id BIGSERIAL PRIMARY KEY,
    venta_folio VARCHAR(20) NOT NULL REFERENCES venta(folio),
    producto_codigo VARCHAR(30) NOT NULL REFERENCES producto(codigo_interno),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    precio_unitario NUMERIC(12, 2) NOT NULL CHECK (precio_unitario > 0),
    subtotal NUMERIC(14, 2) NOT NULL CHECK (subtotal >= 0)
);

CREATE TABLE movimiento_inventario (
    folio VARCHAR(20) PRIMARY KEY,
    producto_codigo VARCHAR(30) NOT NULL REFERENCES producto(codigo_interno),
    tipo_movimiento_id SMALLINT NOT NULL REFERENCES cat_tipo_movimiento(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0),
    existencia_anterior INTEGER NOT NULL,
    existencia_nueva INTEGER NOT NULL,
    referencia VARCHAR(200),
    motivo VARCHAR(500),
    fecha_registro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    registro_por VARCHAR(50) NOT NULL
);

-- Índices
CREATE INDEX idx_producto_nombre ON producto(nombre);
CREATE INDEX idx_producto_categoria ON producto(categoria_id);
CREATE INDEX idx_producto_estatus ON producto(estatus_id);
CREATE INDEX idx_producto_stock ON producto(stock_actual, stock_minimo);
CREATE INDEX idx_compra_proveedor ON compra(proveedor_folio);
CREATE INDEX idx_compra_fecha ON compra(fecha_compra);
CREATE INDEX idx_venta_fecha ON venta(fecha_venta);
CREATE INDEX idx_venta_metodo_pago ON venta(metodo_pago_id);
CREATE INDEX idx_movimiento_producto ON movimiento_inventario(producto_codigo);
CREATE INDEX idx_movimiento_fecha ON movimiento_inventario(fecha_registro);
CREATE INDEX idx_historial_precio_producto ON historial_precio(producto_codigo);
