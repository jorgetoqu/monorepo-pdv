package com.abarrotes.service;

import com.abarrotes.dto.request.DetalleVentaRequest;
import com.abarrotes.dto.request.VentaSuspendidaRequest;
import com.abarrotes.dto.response.VentaSuspendidaResponse;
import com.abarrotes.entity.Cliente;
import com.abarrotes.entity.Producto;
import com.abarrotes.entity.VentaSuspendida;
import com.abarrotes.entity.VentaSuspendidaDetalle;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.VentaSuspendidaRepository;
import com.abarrotes.security.SecurityUtils;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VentaSuspendidaService {

    private final VentaSuspendidaRepository repository;
    private final ClienteService clienteService;
    private final ProductoService productoService;
    private final CuponService cuponService;
    private final PosCalculoService posCalculoService;
    private final UsuarioService usuarioService;

    public VentaSuspendidaService(
            VentaSuspendidaRepository repository,
            ClienteService clienteService,
            ProductoService productoService,
            CuponService cuponService,
            PosCalculoService posCalculoService,
            UsuarioService usuarioService) {
        this.repository = repository;
        this.clienteService = clienteService;
        this.productoService = productoService;
        this.cuponService = cuponService;
        this.posCalculoService = posCalculoService;
        this.usuarioService = usuarioService;
    }

    @Transactional(readOnly = true)
    public List<VentaSuspendidaResponse> listar() {
        if (SecurityUtils.hasRole("ADMIN")) {
            return repository.findAll().stream()
                    .map(EntityMapper::toVentaSuspendidaResumen)
                    .toList();
        }
        return repository.findByCajeroUsernameOrderByFechaSuspendidaDesc(SecurityUtils.currentUsername()).stream()
                .map(EntityMapper::toVentaSuspendidaResumen)
                .toList();
    }

    @Transactional(readOnly = true)
    public VentaSuspendidaResponse obtener(Long id) {
        return EntityMapper.toVentaSuspendida(getOrThrow(id));
    }

    @Transactional
    public VentaSuspendidaResponse guardar(VentaSuspendidaRequest request) {
        if (request.detalles().isEmpty()) {
            throw new BusinessException("La venta suspendida requiere al menos un producto");
        }
        Cliente cliente = clienteService.resolveCliente(request.clienteId());
        String vendedor = resolveVendedor(request.vendedorUsername());
        BigDecimal subtotalLineas = calcularSubtotalLineas(request.detalles());
        BigDecimal descuento = calcularDescuentoPreview(request.cuponCodigo(), subtotalLineas);
        boolean aplicarIva = Boolean.TRUE.equals(request.aplicarIva());
        BigDecimal montoIva = posCalculoService.calcularIva(subtotalLineas, descuento, aplicarIva);

        VentaSuspendida vs = new VentaSuspendida();
        vs.setCajeroUsername(SecurityUtils.currentUsername());
        vs.setClienteId(cliente.getId());
        vs.setVendedorUsername(vendedor);
        vs.setMetodoPagoId(request.metodoPagoId());
        vs.setNotas(request.notas());
        vs.setCuponCodigo(normalizeCupon(request.cuponCodigo()));
        vs.setDescuento(descuento);
        vs.setSubtotal(subtotalLineas);
        vs.setMontoIva(montoIva);
        vs.setAplicarIva(aplicarIva);
        vs.setFechaSuspendida(LocalDateTime.now());
        vs.setFechaRegistro(LocalDateTime.now());
        vs.setRegistroPor(SecurityUtils.currentUsername());

        for (DetalleVentaRequest d : request.detalles()) {
            Producto producto = productoService.getActivoOrThrow(d.productoCodigo());
            VentaSuspendidaDetalle det = new VentaSuspendidaDetalle();
            det.setVentaSuspendida(vs);
            det.setProductoCodigo(d.productoCodigo());
            det.setCantidad(d.cantidad());
            det.setPrecioUnitario(d.precioUnitario());
            vs.getDetalles().add(det);
        }
        return EntityMapper.toVentaSuspendida(repository.save(vs));
    }

    @Transactional
    public void eliminar(Long id) {
        VentaSuspendida vs = getOrThrow(id);
        validateAcceso(vs);
        repository.delete(vs);
    }

    @Transactional
    public void eliminarSilencioso(Long id) {
        repository.findById(id).ifPresent(repository::delete);
    }

    private BigDecimal calcularSubtotalLineas(List<DetalleVentaRequest> detalles) {
        BigDecimal subtotal = BigDecimal.ZERO;
        for (DetalleVentaRequest d : detalles) {
            subtotal = subtotal.add(d.precioUnitario().multiply(BigDecimal.valueOf(d.cantidad())));
        }
        return subtotal.setScale(2, java.math.RoundingMode.HALF_UP);
    }

    private BigDecimal calcularDescuentoPreview(String cuponCodigo, BigDecimal subtotal) {
        if (cuponCodigo == null || cuponCodigo.isBlank()) {
            return BigDecimal.ZERO;
        }
        return cuponService.validar(new com.abarrotes.dto.request.CuponValidarRequest(cuponCodigo, subtotal))
                .descuento();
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

    private void validateAcceso(VentaSuspendida vs) {
        if (!SecurityUtils.hasRole("ADMIN")
                && !vs.getCajeroUsername().equals(SecurityUtils.currentUsername())) {
            throw new BusinessException("No tienes permiso para acceder a esta venta suspendida");
        }
    }

    private VentaSuspendida getOrThrow(Long id) {
        VentaSuspendida vs = repository.findById(id).orElseThrow(() -> new BusinessException("Venta suspendida no encontrada"));
        validateAcceso(vs);
        return vs;
    }
}
