package com.abarrotes.controller;

import com.abarrotes.dto.request.AjusteInventarioRequest;
import com.abarrotes.dto.response.MovimientoResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.service.InventarioService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/inventario")
public class InventarioController {

    private final InventarioService service;

    public InventarioController(InventarioService service) {
        this.service = service;
    }

    @GetMapping("/movimientos")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<MovimientoResponse> movimientos(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String productoCodigo,
            @RequestParam(required = false) Short tipoMovimientoId,
            @RequestParam(required = false) LocalDate desde,
            @RequestParam(required = false) LocalDate hasta,
            @RequestParam(required = false) String registradoPor) {
        return service.listarMovimientos(
                page, size, sort, productoCodigo, tipoMovimientoId, desde, hasta, registradoPor);
    }

    @PostMapping("/ajustes")
    @PreAuthorize("hasRole('ADMIN')")
    public MovimientoResponse ajustar(@Valid @RequestBody AjusteInventarioRequest request) {
        return service.ajustar(request);
    }
}
