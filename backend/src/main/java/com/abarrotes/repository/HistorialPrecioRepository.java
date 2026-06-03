package com.abarrotes.repository;

import com.abarrotes.entity.HistorialPrecio;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HistorialPrecioRepository extends JpaRepository<HistorialPrecio, Long> {

    List<HistorialPrecio> findByProductoCodigoOrderByFechaRegistroDesc(String productoCodigo);
}
