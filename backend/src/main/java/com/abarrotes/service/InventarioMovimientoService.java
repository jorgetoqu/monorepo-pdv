package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.entity.MovimientoInventario;
import com.abarrotes.entity.Producto;
import com.abarrotes.repository.MovimientoInventarioRepository;
import com.abarrotes.security.SecurityUtils;
import java.time.LocalDateTime;
import org.springframework.stereotype.Service;

@Service
public class InventarioMovimientoService {

    private final MovimientoInventarioRepository repository;
    private final SecuenciaFolioService secuenciaFolioService;

    public InventarioMovimientoService(
            MovimientoInventarioRepository repository, SecuenciaFolioService secuenciaFolioService) {
        this.repository = repository;
        this.secuenciaFolioService = secuenciaFolioService;
    }

    public MovimientoInventario registrar(
            Producto producto,
            short tipoMovimientoId,
            int cantidad,
            int existenciaAnterior,
            int existenciaNueva,
            String referencia,
            String motivo) {
        MovimientoInventario m = new MovimientoInventario();
        m.setFolio(secuenciaFolioService.nextFolio(SecuenciaFolioService.ENTIDAD_MOVIMIENTO, "MOV"));
        m.setProductoCodigo(producto.getCodigoInterno());
        m.setTipoMovimientoId(tipoMovimientoId);
        m.setCantidad(cantidad);
        m.setExistenciaAnterior(existenciaAnterior);
        m.setExistenciaNueva(existenciaNueva);
        m.setReferencia(referencia);
        m.setMotivo(motivo);
        m.setFechaRegistro(LocalDateTime.now());
        m.setRegistroPor(SecurityUtils.currentUsername());
        return repository.save(m);
    }

    public void entradaCompra(Producto producto, int cantidad, String compraFolio) {
        int anterior = producto.getStockActual();
        int nuevo = anterior + cantidad;
        producto.setStockActual(nuevo);
        registrar(producto, CatalogIds.TIPO_ENTRADA, cantidad, anterior, nuevo, compraFolio, null);
    }

    public void salidaVenta(Producto producto, int cantidad, String ventaFolio) {
        int anterior = producto.getStockActual();
        int nuevo = anterior - cantidad;
        producto.setStockActual(nuevo);
        registrar(producto, CatalogIds.TIPO_SALIDA, cantidad, anterior, nuevo, ventaFolio, null);
    }

    public void reversaVenta(Producto producto, int cantidad, String ventaFolio) {
        int anterior = producto.getStockActual();
        int nuevo = anterior + cantidad;
        producto.setStockActual(nuevo);
        registrar(producto, CatalogIds.TIPO_REVERSA_VENTA, cantidad, anterior, nuevo, ventaFolio, "Cancelación de venta");
    }

    public void reversaCompra(Producto producto, int cantidad, String compraFolio) {
        int anterior = producto.getStockActual();
        int nuevo = anterior - cantidad;
        producto.setStockActual(nuevo);
        registrar(producto, CatalogIds.TIPO_REVERSA_COMPRA, cantidad, anterior, nuevo, compraFolio, "Cancelación de compra");
    }
}
