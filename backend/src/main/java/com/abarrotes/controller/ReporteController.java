package com.abarrotes.controller;

import com.abarrotes.dto.response.ProductoMasVendidoResponse;
import com.abarrotes.dto.response.ReporteBajoStockResponse;
import com.abarrotes.dto.response.VentasDiaResponse;
import com.abarrotes.service.ReporteService;
import java.time.LocalDate;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/reportes")
public class ReporteController {

    private final ReporteService service;

    public ReporteController(ReporteService service) {
        this.service = service;
    }

    @GetMapping("/bajo-stock")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public ReporteBajoStockResponse bajoStock(
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) String proveedorFolio) {
        return service.bajoStock(categoriaId, proveedorFolio);
    }

    @GetMapping("/ventas-dia")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public VentasDiaResponse ventasDia(
            @RequestParam(required = false) LocalDate fecha,
            @RequestParam(required = false) Short metodoPagoId,
            @RequestParam(required = false) Short estatusId) {
        return service.ventasDia(fecha, metodoPagoId, estatusId);
    }

    @GetMapping("/productos-mas-vendidos")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<ProductoMasVendidoResponse> productosMasVendidos(
            @RequestParam(required = false) LocalDate desde,
            @RequestParam(required = false) LocalDate hasta,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(defaultValue = "10") int limit) {
        return service.productosMasVendidos(desde, hasta, categoriaId, limit);
    }
}
