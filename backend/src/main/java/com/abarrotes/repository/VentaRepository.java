package com.abarrotes.repository;

import com.abarrotes.entity.Venta;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VentaRepository extends JpaRepository<Venta, String>, JpaSpecificationExecutor<Venta> {

    @Query(
            """
            SELECT COALESCE(SUM(v.total), 0)
            FROM Venta v
            WHERE v.estatusId = 1
              AND v.fechaVenta >= :inicio
              AND v.fechaVenta < :fin
            """)
    BigDecimal totalVentasDia(@Param("inicio") LocalDateTime inicio, @Param("fin") LocalDateTime fin);

    @Query(
            """
            SELECT COUNT(v)
            FROM Venta v
            WHERE v.estatusId = 1
              AND v.fechaVenta >= :inicio
              AND v.fechaVenta < :fin
            """)
    long countVentasDia(@Param("inicio") LocalDateTime inicio, @Param("fin") LocalDateTime fin);
}
