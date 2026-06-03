package com.abarrotes.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "compra")
@Getter
@Setter
public class Compra {

    @Id
    @Column(length = 20)
    private String folio;

    @Column(name = "proveedor_folio", nullable = false, length = 20)
    private String proveedorFolio;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "proveedor_folio", insertable = false, updatable = false)
    private Proveedor proveedor;

    @Column(name = "fecha_compra", nullable = false)
    private LocalDate fechaCompra;

    @Column(length = 100)
    private String referencia;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal total;

    @Column(name = "estatus_id", nullable = false)
    private Short estatusId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "estatus_id", insertable = false, updatable = false)
    private CatEstatusOperacion estatus;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(name = "registro_por", nullable = false, length = 50)
    private String registroPor;

    @Column(name = "ultima_modificacion")
    private LocalDateTime ultimaModificacion;

    @Column(name = "modificado_por", length = 50)
    private String modificadoPor;

    @OneToMany(mappedBy = "compra", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetalleCompra> detalles = new ArrayList<>();
}
