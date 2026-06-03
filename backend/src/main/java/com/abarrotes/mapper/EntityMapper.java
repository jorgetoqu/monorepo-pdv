package com.abarrotes.mapper;

import com.abarrotes.dto.response.*;
import com.abarrotes.entity.*;
import java.util.List;

public final class EntityMapper {

    private EntityMapper() {}

    public static CategoriaResponse toCategoria(Categoria c) {
        return new CategoriaResponse(
                c.getId(),
                c.getNombre(),
                c.getDescripcion(),
                c.getEstatusId(),
                estatusValor(c.getEstatus()),
                c.getFechaRegistro(),
                c.getRegistroPor(),
                c.getUltimaModificacion(),
                c.getModificadoPor());
    }

    public static ProveedorResponse toProveedor(Proveedor p) {
        return new ProveedorResponse(
                p.getFolio(),
                p.getNombreComercial(),
                p.getRazonSocial(),
                p.getTelefono(),
                p.getEmail(),
                p.getContactoPrincipal(),
                p.getDireccion(),
                p.getEstatusId(),
                estatusValor(p.getEstatus()),
                p.getFechaRegistro(),
                p.getRegistroPor(),
                p.getUltimaModificacion(),
                p.getModificadoPor());
    }

    public static ProductoResponse toProducto(Producto p) {
        String categoriaNombre = p.getCategoria() != null ? p.getCategoria().getNombre() : null;
        String proveedorNombre = p.getProveedor() != null ? p.getProveedor().getNombreComercial() : null;
        boolean bajoStock = p.getStockActual() <= p.getStockMinimo();
        return new ProductoResponse(
                p.getCodigoInterno(),
                p.getCodigoBarras(),
                p.getNombre(),
                p.getDescripcion(),
                p.getUrlImagen(),
                p.getCategoriaId(),
                categoriaNombre,
                p.getProveedorFolio(),
                proveedorNombre,
                p.getPrecioCompra(),
                p.getPrecioVenta(),
                p.getStockActual(),
                p.getStockMinimo(),
                bajoStock,
                p.getEstatusId(),
                estatusValor(p.getEstatus()),
                p.getFechaRegistro(),
                p.getRegistroPor(),
                p.getUltimaModificacion(),
                p.getModificadoPor());
    }

    public static ProductoDetalleResponse toProductoDetalle(Producto p, List<HistorialPrecio> historial) {
        ProductoResponse base = toProducto(p);
        List<HistorialPrecioResponse> hist = historial.stream()
                .map(h -> new HistorialPrecioResponse(
                        h.getId(),
                        h.getPrecioCompraAnterior(),
                        h.getPrecioCompraNuevo(),
                        h.getPrecioVentaAnterior(),
                        h.getPrecioVentaNuevo(),
                        h.getFechaRegistro(),
                        h.getRegistroPor()))
                .toList();
        return new ProductoDetalleResponse(base, hist);
    }

    public static MovimientoResponse toMovimiento(MovimientoInventario m) {
        String productoNombre = m.getProducto() != null ? m.getProducto().getNombre() : null;
        String tipoValor = m.getTipoMovimiento() != null ? m.getTipoMovimiento().getValor() : null;
        return new MovimientoResponse(
                m.getFolio(),
                m.getProductoCodigo(),
                productoNombre,
                m.getTipoMovimientoId(),
                tipoValor,
                m.getCantidad(),
                m.getExistenciaAnterior(),
                m.getExistenciaNueva(),
                m.getReferencia(),
                m.getMotivo(),
                m.getFechaRegistro(),
                m.getRegistroPor());
    }

    public static CompraResponse toCompra(Compra c) {
        String proveedorNombre = c.getProveedor() != null ? c.getProveedor().getNombreComercial() : null;
        String estatusValor = c.getEstatus() != null ? c.getEstatus().getValor() : null;
        List<DetalleCompraResponse> detalles = c.getDetalles().stream()
                .map(d -> new DetalleCompraResponse(
                        d.getId(),
                        d.getProductoCodigo(),
                        d.getProducto() != null ? d.getProducto().getNombre() : null,
                        d.getCantidad(),
                        d.getCostoUnitario(),
                        d.getSubtotal()))
                .toList();
        return new CompraResponse(
                c.getFolio(),
                c.getProveedorFolio(),
                proveedorNombre,
                c.getFechaCompra(),
                c.getReferencia(),
                c.getTotal(),
                c.getEstatusId(),
                estatusValor,
                c.getFechaRegistro(),
                c.getRegistroPor(),
                detalles);
    }

    public static VentaResponse toVenta(Venta v) {
        String metodoPago = v.getMetodoPago() != null ? v.getMetodoPago().getValor() : null;
        String estatusValor = v.getEstatus() != null ? v.getEstatus().getValor() : null;
        List<DetalleVentaResponse> detalles = v.getDetalles().stream()
                .map(d -> new DetalleVentaResponse(
                        d.getId(),
                        d.getProductoCodigo(),
                        d.getProducto() != null ? d.getProducto().getNombre() : null,
                        d.getCantidad(),
                        d.getPrecioUnitario(),
                        d.getSubtotal()))
                .toList();
        return new VentaResponse(
                v.getFolio(),
                v.getFechaVenta(),
                v.getMetodoPagoId(),
                metodoPago,
                v.getClienteId(),
                v.getCliente() != null ? v.getCliente().getNombre() : null,
                v.getVendedorUsername(),
                v.getNotas(),
                v.getSubtotal(),
                v.getDescuento(),
                v.getMontoIva(),
                v.getCuponCodigo(),
                v.getTotal(),
                v.getEstatusId(),
                estatusValor,
                v.getFechaRegistro(),
                v.getRegistroPor(),
                detalles);
    }

    public static ClienteResponse toCliente(Cliente c) {
        return new ClienteResponse(
                c.getId(),
                c.getNombre(),
                c.getTelefono(),
                c.isEsMostrador(),
                c.getEstatusId(),
                estatusValor(c.getEstatus()),
                c.getFechaRegistro(),
                c.getRegistroPor(),
                c.getUltimaModificacion(),
                c.getModificadoPor());
    }

    public static CuponResponse toCupon(Cupon c) {
        return new CuponResponse(
                c.getId(),
                c.getCodigo(),
                c.getTipo(),
                c.getValor(),
                c.getFechaInicio(),
                c.getFechaFin(),
                c.getUsosMaximos(),
                c.getUsosActuales(),
                c.getEstatusId(),
                estatusValor(c.getEstatus()),
                c.getFechaRegistro(),
                c.getRegistroPor(),
                c.getUltimaModificacion(),
                c.getModificadoPor());
    }

    public static VentaSuspendidaResponse toVentaSuspendidaResumen(VentaSuspendida vs) {
        return toVentaSuspendida(vs, false);
    }

    public static VentaSuspendidaResponse toVentaSuspendida(VentaSuspendida vs) {
        return toVentaSuspendida(vs, true);
    }

    private static VentaSuspendidaResponse toVentaSuspendida(VentaSuspendida vs, boolean includeDetalles) {
        String clienteNombre = vs.getCliente() != null ? vs.getCliente().getNombre() : null;
        java.math.BigDecimal total = vs.getSubtotal().subtract(vs.getDescuento()).add(vs.getMontoIva());
        List<VentaSuspendidaDetalleResponse> detalles = includeDetalles
                ? vs.getDetalles().stream().map(EntityMapper::toVentaSuspendidaDetalle).toList()
                : List.of();
        return new VentaSuspendidaResponse(
                vs.getId(),
                vs.getCajeroUsername(),
                vs.getClienteId(),
                clienteNombre,
                vs.getVendedorUsername(),
                vs.getMetodoPagoId(),
                vs.getNotas(),
                vs.getCuponCodigo(),
                vs.getDescuento(),
                vs.getSubtotal(),
                vs.getMontoIva(),
                total,
                vs.isAplicarIva(),
                vs.getFechaSuspendida(),
                detalles);
    }

    private static VentaSuspendidaDetalleResponse toVentaSuspendidaDetalle(VentaSuspendidaDetalle d) {
        String nombre = d.getProducto() != null ? d.getProducto().getNombre() : null;
        String urlImagen = d.getProducto() != null ? d.getProducto().getUrlImagen() : null;
        java.math.BigDecimal subtotal =
                d.getPrecioUnitario().multiply(java.math.BigDecimal.valueOf(d.getCantidad()));
        return new VentaSuspendidaDetalleResponse(
                d.getId(),
                d.getProductoCodigo(),
                nombre,
                urlImagen,
                d.getCantidad(),
                d.getPrecioUnitario(),
                subtotal);
    }

    public static UsuarioResponse toUsuario(Usuario u) {
        List<String> roles = u.getRoles().stream().map(Rol::getNombre).toList();
        return new UsuarioResponse(
                u.getId(),
                u.getUsername(),
                u.getNombre(),
                u.getEstatusId(),
                estatusValor(u.getEstatus()),
                roles,
                u.getFechaRegistro(),
                u.getRegistroPor());
    }

    private static String estatusValor(CatEstatusGeneral estatus) {
        return estatus != null ? estatus.getValor() : null;
    }
}
