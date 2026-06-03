package com.abarrotes.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "venta_suspendida_detalle")
@Getter
@Setter
public class VentaSuspendidaDetalle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "venta_suspendida_id", nullable = false)
    private Long ventaSuspendidaId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "venta_suspendida_id", insertable = false, updatable = false)
    private VentaSuspendida ventaSuspendida;

    @Column(name = "producto_codigo", nullable = false, length = 30)
    private String productoCodigo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "producto_codigo", insertable = false, updatable = false)
    private Producto producto;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "precio_unitario", nullable = false, precision = 12, scale = 2)
    private BigDecimal precioUnitario;
}
