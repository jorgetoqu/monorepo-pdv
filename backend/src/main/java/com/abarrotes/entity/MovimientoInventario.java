package com.abarrotes.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "movimiento_inventario")
@Getter
@Setter
public class MovimientoInventario {

    @Id
    @Column(length = 20)
    private String folio;

    @Column(name = "producto_codigo", nullable = false, length = 30)
    private String productoCodigo;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "producto_codigo", insertable = false, updatable = false)
    private Producto producto;

    @Column(name = "tipo_movimiento_id", nullable = false)
    private Short tipoMovimientoId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tipo_movimiento_id", insertable = false, updatable = false)
    private CatTipoMovimiento tipoMovimiento;

    @Column(nullable = false)
    private Integer cantidad;

    @Column(name = "existencia_anterior", nullable = false)
    private Integer existenciaAnterior;

    @Column(name = "existencia_nueva", nullable = false)
    private Integer existenciaNueva;

    @Column(length = 200)
    private String referencia;

    @Column(length = 500)
    private String motivo;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(name = "registro_por", nullable = false, length = 50)
    private String registroPor;
}
