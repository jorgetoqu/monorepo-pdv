package com.abarrotes.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "secuencia_folio")
@Getter
@Setter
public class SecuenciaFolio {

    @Id
    @Column(length = 30)
    private String entidad;

    @Column(name = "ultimo_valor", nullable = false)
    private Long ultimoValor;
}
