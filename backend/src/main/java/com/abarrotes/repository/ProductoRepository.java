package com.abarrotes.repository;

import com.abarrotes.entity.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ProductoRepository extends JpaRepository<Producto, String>, JpaSpecificationExecutor<Producto> {

    boolean existsByCodigoInterno(String codigoInterno);

    boolean existsByCodigoBarras(String codigoBarras);

    boolean existsByCodigoBarrasAndCodigoInternoNot(String codigoBarras, String codigoInterno);
}
