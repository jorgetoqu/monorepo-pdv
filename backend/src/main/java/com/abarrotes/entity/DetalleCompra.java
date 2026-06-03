package com.abarrotes.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "detalle_compra")
@Getter
@Setter
public class DetalleCompra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "compra_folio", nullable = false, length = 20)
    private String compraFolio;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "compra_folio", insertable = false, updatable = false)
    private Compra compra;

    @Column(name = "producto_codigo", nullable = false, length = 30)
    private String productoCodigo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "producto_codigo", insertable = false, updatable = false)
    private Producto producto;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "costo_unitario", nullable = false, precision = 12, scale = 2)
    private BigDecimal costoUnitario;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal subtotal;
}
