-- V2 Seed — Catálogos, roles y secuencias (usuarios vía DataSeeder en backend)

INSERT INTO cat_estatus_general (id, valor) VALUES
    (1, 'Activo'),
    (2, 'Inactivo');

INSERT INTO cat_tipo_movimiento (id, valor) VALUES
    (1, 'Entrada'),
    (2, 'Salida'),
    (3, 'Ajuste entrada'),
    (4, 'Ajuste salida'),
    (5, 'Reversa venta'),
    (6, 'Reversa compra');

INSERT INTO cat_metodo_pago (id, valor) VALUES
    (1, 'Efectivo'),
    (2, 'Tarjeta'),
    (3, 'Transferencia'),
    (4, 'Mixto');

INSERT INTO cat_estatus_operacion (id, valor) VALUES
    (1, 'Registrada'),
    (2, 'Cancelada');

INSERT INTO rol (id, nombre) VALUES
    (1, 'ADMIN'),
    (2, 'CAJERO');

INSERT INTO secuencia_folio (entidad, ultimo_valor) VALUES
    ('PROVEEDOR', 0),
    ('COMPRA', 0),
    ('VENTA', 0),
    ('MOVIMIENTO', 0);
