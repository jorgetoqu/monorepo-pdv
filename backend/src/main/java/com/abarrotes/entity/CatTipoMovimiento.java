package com.abarrotes.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "cat_tipo_movimiento")
@Getter
@Setter
public class CatTipoMovimiento {

    @Id
    private Short id;

    @Column(nullable = false, unique = true, length = 50)
    private String valor;
}
