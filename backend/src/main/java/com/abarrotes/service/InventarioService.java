package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.AjusteInventarioRequest;
import com.abarrotes.dto.response.MovimientoResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.entity.Producto;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.MovimientoInventarioRepository;
import com.abarrotes.repository.ProductoRepository;
import com.abarrotes.util.PageableUtil;
import jakarta.persistence.criteria.JoinType;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class InventarioService {

    private final MovimientoInventarioRepository movimientoRepository;
    private final ProductoService productoService;
    private final ProductoRepository productoRepository;
    private final InventarioMovimientoService inventarioMovimientoService;

    public InventarioService(
            MovimientoInventarioRepository movimientoRepository,
            ProductoService productoService,
            ProductoRepository productoRepository,
            InventarioMovimientoService inventarioMovimientoService) {
        this.movimientoRepository = movimientoRepository;
        this.productoService = productoService;
        this.productoRepository = productoRepository;
        this.inventarioMovimientoService = inventarioMovimientoService;
    }

    public PageResponse<MovimientoResponse> listarMovimientos(
            int page,
            int size,
            String sort,
            String productoCodigo,
            Short tipoMovimientoId,
            LocalDate desde,
            LocalDate hasta,
            String registradoPor) {
        Specification<com.abarrotes.entity.MovimientoInventario> spec = (root, query, cb) -> {
            List<jakarta.persistence.criteria.Predicate> predicates = new ArrayList<>();
            if (productoCodigo != null && !productoCodigo.isBlank()) {
                predicates.add(cb.equal(root.get("productoCodigo"), productoCodigo));
            }
            if (tipoMovimientoId != null) {
                predicates.add(cb.equal(root.get("tipoMovimientoId"), tipoMovimientoId));
            }
            if (desde != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("fechaRegistro"), desde.atStartOfDay()));
            }
            if (hasta != null) {
                predicates.add(cb.lessThan(root.get("fechaRegistro"), hasta.plusDays(1).atStartOfDay()));
            }
            if (registradoPor != null && !registradoPor.isBlank()) {
                predicates.add(cb.equal(root.get("registroPor"), registradoPor));
            }
            return cb.and(predicates.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };
        Page<com.abarrotes.entity.MovimientoInventario> result =
                movimientoRepository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toMovimiento));
    }

    @Transactional
    public MovimientoResponse ajustar(AjusteInventarioRequest request) {
        Producto producto = productoService.getActivoOrThrow(request.productoCodigo());
        int cantidad = request.cantidad();
        String tipo = request.tipo().toUpperCase();
        short tipoMovimiento;
        int anterior = producto.getStockActual();
        int nuevo;
        if ("ENTRADA".equals(tipo)) {
            tipoMovimiento = CatalogIds.TIPO_AJUSTE_ENTRADA;
            nuevo = anterior + cantidad;
        } else if ("SALIDA".equals(tipo)) {
            if (cantidad > anterior) {
                throw new BusinessException("No se permite ajuste de salida si la cantidad excede el stock actual");
            }
            tipoMovimiento = CatalogIds.TIPO_AJUSTE_SALIDA;
            nuevo = anterior - cantidad;
        } else {
            throw new BusinessException("Tipo de ajuste no válido. Use ENTRADA o SALIDA");
        }
        producto.setStockActual(nuevo);
        productoRepository.save(producto);
        var mov = inventarioMovimientoService.registrar(
                producto, tipoMovimiento, cantidad, anterior, nuevo, null, request.motivo());
        return EntityMapper.toMovimiento(mov);
    }
}
