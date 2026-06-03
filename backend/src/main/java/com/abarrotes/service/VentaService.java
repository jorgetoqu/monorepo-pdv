package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.DetalleVentaRequest;
import com.abarrotes.dto.request.VentaRequest;
import com.abarrotes.dto.response.FolioPreviewResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.VentaResponse;
import com.abarrotes.entity.Cliente;
import com.abarrotes.entity.DetalleVenta;
import com.abarrotes.entity.Producto;
import com.abarrotes.entity.Venta;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.ProductoRepository;
import com.abarrotes.repository.VentaRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import jakarta.persistence.criteria.JoinType;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VentaService {

    private final VentaRepository ventaRepository;
    private final ProductoRepository productoRepository;
    private final ProductoService productoService;
    private final SecuenciaFolioService secuenciaFolioService;
    private final InventarioMovimientoService inventarioMovimientoService;
    private final ClienteService clienteService;
    private final CuponService cuponService;
    private final PosCalculoService posCalculoService;
    private final UsuarioService usuarioService;
    private final VentaSuspendidaService ventaSuspendidaService;

    public VentaService(
            VentaRepository ventaRepository,
            ProductoRepository productoRepository,
            ProductoService productoService,
            SecuenciaFolioService secuenciaFolioService,
            InventarioMovimientoService inventarioMovimientoService,
            ClienteService clienteService,
            CuponService cuponService,
            PosCalculoService posCalculoService,
            UsuarioService usuarioService,
            VentaSuspendidaService ventaSuspendidaService) {
        this.ventaRepository = ventaRepository;
        this.productoRepository = productoRepository;
        this.productoService = productoService;
        this.secuenciaFolioService = secuenciaFolioService;
        this.inventarioMovimientoService = inventarioMovimientoService;
        this.clienteService = clienteService;
        this.cuponService = cuponService;
        this.posCalculoService = posCalculoService;
        this.usuarioService = usuarioService;
        this.ventaSuspendidaService = ventaSuspendidaService;
    }

    @Transactional(readOnly = true)
    public FolioPreviewResponse siguienteFolio() {
        return new FolioPreviewResponse(
                secuenciaFolioService.peekNextFolio(SecuenciaFolioService.ENTIDAD_VENTA, "VEN"));
    }

    @Transactional(readOnly = true)
    public PageResponse<VentaResponse> listar(
            int page,
            int size,
            String sort,
            Short metodoPagoId,
            Short estatusId,
            LocalDate desde,
            LocalDate hasta) {
        Specification<Venta> spec = (root, query, cb) -> {
            List<jakarta.persistence.criteria.Predicate> predicates = new ArrayList<>();
            if (metodoPagoId != null) {
                predicates.add(cb.equal(root.get("metodoPagoId"), metodoPagoId));
            }
            if (estatusId != null) {
                predicates.add(cb.equal(root.get("estatusId"), estatusId));
            }
            if (desde != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("fechaVenta"), desde.atStartOfDay()));
            }
            if (hasta != null) {
                predicates.add(cb.lessThan(root.get("fechaVenta"), hasta.plusDays(1).atStartOfDay()));
            }
            return cb.and(predicates.toArray(new jakarta.persistence.criteria.Predicate[0]));
        };
        Page<Venta> result = ventaRepository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toVenta));
    }

    @Transactional(readOnly = true)
    public VentaResponse obtener(String folio) {
        return EntityMapper.toVenta(getOrThrow(folio));
    }

    @Transactional
    public VentaResponse registrar(VentaRequest request) {
        Venta venta = new Venta();
        venta.setFolio(secuenciaFolioService.nextFolio(SecuenciaFolioService.ENTIDAD_VENTA, "VEN"));
        venta.setFechaVenta(LocalDateTime.now());
        venta.setMetodoPagoId(request.metodoPagoId());
        venta.setEstatusId(CatalogIds.OPERACION_REGISTRADA);
        venta.setFechaRegistro(LocalDateTime.now());
        venta.setRegistroPor(SecurityUtils.currentUsername());

        Cliente cliente = clienteService.resolveCliente(request.clienteId());
        venta.setClienteId(cliente.getId());
        venta.setVendedorUsername(resolveVendedor(request.vendedorUsername()));
        venta.setNotas(request.notas());

        boolean aplicarIva = Boolean.TRUE.equals(request.aplicarIva());
        boolean isAdmin = SecurityUtils.hasRole("ADMIN");
        BigDecimal subtotalLineas = BigDecimal.ZERO;

        for (DetalleVentaRequest d : request.detalles()) {
            Producto producto = productoService.getActivoOrThrow(d.productoCodigo());
            if (producto.getStockActual() < d.cantidad()) {
                throw new BusinessException("No hay stock suficiente para completar la venta");
            }
            BigDecimal precioUnitario = d.precioUnitario();
            if (!isAdmin && precioUnitario.compareTo(producto.getPrecioVenta()) != 0) {
                throw new BusinessException("No tienes permisos para modificar el precio unitario");
            }
            if (precioUnitario.compareTo(BigDecimal.ZERO) <= 0) {
                throw new BusinessException("El precio unitario debe ser mayor que 0");
            }
            BigDecimal subtotal = precioUnitario.multiply(BigDecimal.valueOf(d.cantidad()));
            DetalleVenta det = new DetalleVenta();
            det.setVentaFolio(venta.getFolio());
            det.setProductoCodigo(d.productoCodigo());
            det.setCantidad(d.cantidad());
            det.setPrecioUnitario(precioUnitario);
            det.setSubtotal(subtotal);
            venta.getDetalles().add(det);
            subtotalLineas = subtotalLineas.add(subtotal);
            inventarioMovimientoService.salidaVenta(producto, d.cantidad(), venta.getFolio());
            productoRepository.save(producto);
        }

        subtotalLineas = subtotalLineas.setScale(2, RoundingMode.HALF_UP);
        BigDecimal descuento = cuponService.aplicarCupon(request.cuponCodigo(), subtotalLineas);
        BigDecimal montoIva = posCalculoService.calcularIva(subtotalLineas, descuento, aplicarIva);
        BigDecimal total = posCalculoService.calcularTotal(subtotalLineas, descuento, montoIva);

        venta.setSubtotal(subtotalLineas);
        venta.setDescuento(descuento);
        venta.setMontoIva(montoIva);
        venta.setCuponCodigo(normalizeCupon(request.cuponCodigo()));
        venta.setTotal(total);

        VentaResponse response = EntityMapper.toVenta(ventaRepository.save(venta));

        if (request.ventaSuspendidaId() != null) {
            ventaSuspendidaService.eliminarSilencioso(request.ventaSuspendidaId());
        }

        return response;
    }

    @Transactional
    public VentaResponse cancelar(String folio) {
        Venta venta = getOrThrow(folio);
        if (venta.getEstatusId() == CatalogIds.OPERACION_CANCELADA) {
            throw new BusinessException("La venta ya está cancelada");
        }
        for (DetalleVenta det : venta.getDetalles()) {
            Producto producto = productoRepository.findById(det.getProductoCodigo()).orElseThrow();
            inventarioMovimientoService.reversaVenta(producto, det.getCantidad(), folio);
            productoRepository.save(producto);
        }
        venta.setEstatusId(CatalogIds.OPERACION_CANCELADA);
        venta.setUltimaModificacion(LocalDateTime.now());
        venta.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toVenta(ventaRepository.save(venta));
    }

    private String resolveVendedor(String vendedorUsername) {
        if (!SecurityUtils.hasRole("ADMIN")) {
            return SecurityUtils.currentUsername();
        }
        if (vendedorUsername == null || vendedorUsername.isBlank()) {
            return SecurityUtils.currentUsername();
        }
        usuarioService.validarVendedorActivo(vendedorUsername);
        return vendedorUsername;
    }

    private String normalizeCupon(String cuponCodigo) {
        if (cuponCodigo == null || cuponCodigo.isBlank()) {
            return null;
        }
        return cuponCodigo.trim().toUpperCase();
    }

    private Venta getOrThrow(String folio) {
        Specification<Venta> spec = (root, query, cb) -> {
            query.distinct(true);
            root.fetch("detalles", JoinType.LEFT);
            root.fetch("metodoPago", JoinType.LEFT);
            root.fetch("estatus", JoinType.LEFT);
            root.fetch("cliente", JoinType.LEFT);
            return cb.equal(root.get("folio"), folio);
        };
        return ventaRepository.findAll(spec).stream()
                .findFirst()
                .orElseThrow(() -> new BusinessException("Venta no encontrada"));
    }
}
