package com.abarrotes.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "proveedor")
@Getter
@Setter
public class Proveedor {

    @Id
    @Column(length = 20)
    private String folio;

    @Column(name = "nombre_comercial", nullable = false, length = 150)
    private String nombreComercial;

    @Column(name = "razon_social", length = 200)
    private String razonSocial;

    @Column(length = 20)
    private String telefono;

    @Column(length = 150)
    private String email;

    @Column(name = "contacto_principal", length = 150)
    private String contactoPrincipal;

    @Column(length = 300)
    private String direccion;

    @Column(name = "estatus_id", nullable = false)
    private Short estatusId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "estatus_id", insertable = false, updatable = false)
    private CatEstatusGeneral estatus;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro;

    @Column(name = "registro_por", length = 50)
    private String registroPor;

    @Column(name = "ultima_modificacion")
    private LocalDateTime ultimaModificacion;

    @Column(name = "modificado_por", length = 50)
    private String modificadoPor;
}
