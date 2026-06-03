package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.CompraRequest;
import com.abarrotes.dto.request.DetalleCompraRequest;
import com.abarrotes.dto.response.CompraResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.entity.Compra;
import com.abarrotes.entity.DetalleCompra;
import com.abarrotes.entity.Producto;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.CompraRepository;
import com.abarrotes.repository.ProductoRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import com.abarrotes.util.SpecificationUtil;
import jakarta.persistence.criteria.JoinType;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CompraService {

    private final CompraRepository compraRepository;
    private final ProductoRepository productoRepository;
    private final ProveedorService proveedorService;
    private final SecuenciaFolioService secuenciaFolioService;
    private final InventarioMovimientoService inventarioMovimientoService;

    public CompraService(
            CompraRepository compraRepository,
            ProductoRepository productoRepository,
            ProveedorService proveedorService,
            SecuenciaFolioService secuenciaFolioService,
            InventarioMovimientoService inventarioMovimientoService) {
        this.compraRepository = compraRepository;
        this.productoRepository = productoRepository;
        this.proveedorService = proveedorService;
        this.secuenciaFolioService = secuenciaFolioService;
        this.inventarioMovimientoService = inventarioMovimientoService;
    }

    @Transactional(readOnly = true)
    public PageResponse<CompraResponse> listar(
            int page, int size, String sort, String proveedorFolio, Short estatusId, LocalDate desde, LocalDate hasta) {
        Specification<Compra> spec = (root, query, cb) -> {
            List<jakarta.persistence.criteria.Predicate> predicates = new ArrayList<>();
            if (proveedorFolio != null && !proveedorFolio.isBlank()) {
                predicates.add(cb.equal(root.get("proveedorFolio"), proveedorFolio));
            }
            if (estatusId != null) {
                predicates.add(cb.equal(root.get("estatusId"), estatusId));
            }
            if (desde != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("fechaCompra"), desde));
            }
            if (hasta != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("fechaCompra"), hasta));
            }
            return cb.and(predicates.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };
        Page<Compra> result = compraRepository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toCompra));
    }

    @Transactional(readOnly = true)
    public CompraResponse obtener(String folio) {
        return EntityMapper.toCompra(getOrThrow(folio));
    }

    @Transactional
    public CompraResponse registrar(CompraRequest request) {
        proveedorService.getOrThrow(request.proveedorFolio());
        Compra compra = new Compra();
        compra.setFolio(secuenciaFolioService.nextFolio(SecuenciaFolioService.ENTIDAD_COMPRA, "COM"));
        compra.setProveedorFolio(request.proveedorFolio());
        compra.setFechaCompra(request.fechaCompra());
        compra.setReferencia(request.referencia());
        compra.setEstatusId(CatalogIds.OPERACION_REGISTRADA);
        compra.setFechaRegistro(LocalDateTime.now());
        compra.setRegistroPor(SecurityUtils.currentUsername());

        BigDecimal total = BigDecimal.ZERO;
        for (DetalleCompraRequest d : request.detalles()) {
            Producto producto = productoRepository
                    .findById(d.productoCodigo())
                    .orElseThrow(() -> new BusinessException("Producto no encontrado: " + d.productoCodigo()));
            if (producto.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
                throw new BusinessException("El producto no está activo: " + d.productoCodigo());
            }
            BigDecimal subtotal = d.costoUnitario().multiply(BigDecimal.valueOf(d.cantidad()));
            DetalleCompra det = new DetalleCompra();
            det.setCompraFolio(compra.getFolio());
            det.setProductoCodigo(d.productoCodigo());
            det.setCantidad(d.cantidad());
            det.setCostoUnitario(d.costoUnitario());
            det.setSubtotal(subtotal);
            compra.getDetalles().add(det);
            total = total.add(subtotal);
            inventarioMovimientoService.entradaCompra(producto, d.cantidad(), compra.getFolio());
            productoRepository.save(producto);
        }
        compra.setTotal(total);
        return EntityMapper.toCompra(compraRepository.save(compra));
    }

    @Transactional
    public CompraResponse cancelar(String folio) {
        Compra compra = getOrThrow(folio);
        if (compra.getEstatusId() == CatalogIds.OPERACION_CANCELADA) {
            throw new BusinessException("La compra ya está cancelada");
        }
        for (DetalleCompra det : compra.getDetalles()) {
            Producto producto = productoRepository
                    .findById(det.getProductoCodigo())
                    .orElseThrow(() -> new BusinessException("Producto no encontrado"));
            if (producto.getStockActual() < det.getCantidad()) {
                throw new BusinessException(
                        "No se puede cancelar la compra porque no existe stock suficiente para revertirla");
            }
        }
        for (DetalleCompra det : compra.getDetalles()) {
            Producto producto = productoRepository.findById(det.getProductoCodigo()).orElseThrow();
            inventarioMovimientoService.reversaCompra(producto, det.getCantidad(), folio);
            productoRepository.save(producto);
        }
        compra.setEstatusId(CatalogIds.OPERACION_CANCELADA);
        compra.setUltimaModificacion(LocalDateTime.now());
        compra.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCompra(compraRepository.save(compra));
    }

    private Compra getOrThrow(String folio) {
        Specification<Compra> spec = (root, query, cb) -> {
            query.distinct(true);
            root.fetch("detalles", JoinType.LEFT);
            root.fetch("proveedor", JoinType.LEFT);
            root.fetch("estatus", JoinType.LEFT);
            return cb.equal(root.get("folio"), folio);
        };
        return compraRepository.findAll(spec).stream()
                .findFirst()
                .orElseThrow(() -> new BusinessException("Compra no encontrada"));
    }
}
