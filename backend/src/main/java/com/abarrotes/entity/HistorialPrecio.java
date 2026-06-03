package com.abarrotes.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "historial_precio")
@Getter
@Setter
public class HistorialPrecio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "producto_codigo", nullable = false, length = 30)
    private String productoCodigo;

    @Column(name = "precio_compra_anterior", precision = 12, scale = 2)
    private BigDecimal precioCompraAnterior;

    @Column(name = "precio_compra_nuevo", precision = 12, scale = 2)
    private BigDecimal precioCompraNuevo;

    @Column(name = "precio_venta_anterior", precision = 12, scale = 2)
    private BigDecimal precioVentaAnterior;

    @Column(name = "precio_venta_nuevo", precision = 12, scale = 2)
    private BigDecimal precioVentaNuevo;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(name = "registro_por", nullable = false, length = 50)
    private String registroPor;
}
