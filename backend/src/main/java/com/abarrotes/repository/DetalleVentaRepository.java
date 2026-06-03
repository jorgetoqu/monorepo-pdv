package com.abarrotes.repository;

import com.abarrotes.dto.response.ProductoMasVendidoResponse;
import com.abarrotes.entity.DetalleVenta;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface DetalleVentaRepository extends JpaRepository<DetalleVenta, Long> {

    @Query(
            """
            SELECT new com.abarrotes.dto.response.ProductoMasVendidoResponse(
                dv.productoCodigo,
                p.nombre,
                SUM(dv.cantidad),
                SUM(dv.subtotal))
            FROM DetalleVenta dv
            JOIN Producto p ON p.codigoInterno = dv.productoCodigo
            JOIN Venta v ON v.folio = dv.ventaFolio
            WHERE v.estatusId = 1
              AND (:desde IS NULL OR v.fechaVenta >= :desde)
              AND (:hasta IS NULL OR v.fechaVenta < :hasta)
              AND (:categoriaId IS NULL OR p.categoriaId = :categoriaId)
            GROUP BY dv.productoCodigo, p.nombre
            ORDER BY SUM(dv.cantidad) DESC
            """)
    List<ProductoMasVendidoResponse> productosMasVendidos(
            @Param("desde") LocalDateTime desde,
            @Param("hasta") LocalDateTime hasta,
            @Param("categoriaId") Long categoriaId);
}
