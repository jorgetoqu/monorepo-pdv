package com.abarrotes.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "venta_suspendida")
@Getter
@Setter
public class VentaSuspendida {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "cajero_username", nullable = false, length = 50)
    private String cajeroUsername;

    @Column(name = "cliente_id")
    private Long clienteId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cliente_id", insertable = false, updatable = false)
    private Cliente cliente;

    @Column(name = "vendedor_username", length = 50)
    private String vendedorUsername;

    @Column(name = "metodo_pago_id")
    private Short metodoPagoId;

    @Column(length = 500)
    private String notas;

    @Column(name = "cupon_codigo", length = 30)
    private String cuponCodigo;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal descuento;

    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal subtotal;

    @Column(name = "monto_iva", nullable = false, precision = 14, scale = 2)
    private BigDecimal montoIva;

    @Column(name = "aplicar_iva", nullable = false)
    private boolean aplicarIva;

    @Column(name = "fecha_suspendida", nullable = false)
    private LocalDateTime fechaSuspendida;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(name = "registro_por", nullable = false, length = 50)
    private String registroPor;

    @OneToMany(mappedBy = "ventaSuspendida", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<VentaSuspendidaDetalle> detalles = new ArrayList<>();
}
