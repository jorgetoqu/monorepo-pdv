package com.abarrotes.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "cliente")
@Getter
@Setter
public class Cliente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(length = 30)
    private String telefono;

    @Column(name = "es_mostrador", nullable = false)
    private boolean esMostrador;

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
