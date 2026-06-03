package com.abarrotes.repository;

import com.abarrotes.entity.MovimientoInventario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface MovimientoInventarioRepository
        extends JpaRepository<MovimientoInventario, String>, JpaSpecificationExecutor<MovimientoInventario> {}
