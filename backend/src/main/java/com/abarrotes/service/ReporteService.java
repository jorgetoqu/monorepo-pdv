package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.response.*;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.DetalleVentaRepository;
import com.abarrotes.repository.VentaRepository;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

@Service
public class ReporteService {

    private final ProductoService productoService;
    private final DetalleVentaRepository detalleVentaRepository;
    private final VentaRepository ventaRepository;

    public ReporteService(
            ProductoService productoService,
            DetalleVentaRepository detalleVentaRepository,
            VentaRepository ventaRepository) {
        this.productoService = productoService;
        this.detalleVentaRepository = detalleVentaRepository;
        this.ventaRepository = ventaRepository;
    }

    public ReporteBajoStockResponse bajoStock(Long categoriaId, String proveedorFolio) {
        PageResponse<ProductoResponse> page = productoService.listar(
                0, 500, "nombre,asc", null, CatalogIds.ESTATUS_ACTIVO, true, categoriaId, null);
        List<ProductoResponse> filtered = page.content().stream()
                .filter(p -> proveedorFolio == null
                        || proveedorFolio.isBlank()
                        || proveedorFolio.equals(p.proveedorFolio()))
                .toList();
        return new ReporteBajoStockResponse(filtered, filtered.size());
    }

    public VentasDiaResponse ventasDia(LocalDate fecha, Short metodoPagoId, Short estatusId) {
        LocalDate dia = fecha != null ? fecha : LocalDate.now();
        LocalDateTime inicio = dia.atStartOfDay();
        LocalDateTime fin = dia.plusDays(1).atStartOfDay();
        Short estatus = estatusId != null ? estatusId : CatalogIds.OPERACION_REGISTRADA;

        Specification<com.abarrotes.entity.Venta> spec = (root, query, cb) -> {
            var predicates = new java.util.ArrayList<jakarta.persistence.criteria.Predicate>();
            predicates.add(cb.greaterThanOrEqualTo(root.get("fechaVenta"), inicio));
            predicates.add(cb.lessThan(root.get("fechaVenta"), fin));
            predicates.add(cb.equal(root.get("estatusId"), estatus));
            if (metodoPagoId != null) {
                predicates.add(cb.equal(root.get("metodoPagoId"), metodoPagoId));
            }
            return cb.and(predicates.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };
        var ventas = ventaRepository.findAll(spec).stream().map(EntityMapper::toVenta).toList();
        BigDecimal total = ventaRepository.totalVentasDia(inicio, fin);
        long count = ventaRepository.countVentasDia(inicio, fin);
        return new VentasDiaResponse(total, count, ventas);
    }

    public List<ProductoMasVendidoResponse> productosMasVendidos(
            LocalDate desde, LocalDate hasta, Long categoriaId, int limit) {
        LocalDateTime desdeDt = desde != null ? desde.atStartOfDay() : null;
        LocalDateTime hastaDt = hasta != null ? hasta.plusDays(1).atStartOfDay() : null;
        return detalleVentaRepository.productosMasVendidos(desdeDt, hastaDt, categoriaId).stream()
                .limit(limit > 0 ? limit : 10)
                .toList();
    }
}
