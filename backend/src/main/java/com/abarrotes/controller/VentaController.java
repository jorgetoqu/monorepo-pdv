package com.abarrotes.controller;

import com.abarrotes.dto.request.VentaRequest;
import com.abarrotes.dto.response.FolioPreviewResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.VentaResponse;
import com.abarrotes.service.VentaService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ventas")
public class VentaController {

    private final VentaService service;

    public VentaController(VentaService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<VentaResponse> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) Short metodoPagoId,
            @RequestParam(required = false) Short estatusId,
            @RequestParam(required = false) LocalDate desde,
            @RequestParam(required = false) LocalDate hasta) {
        return service.listar(page, size, sort, metodoPagoId, estatusId, desde, hasta);
    }

    @GetMapping("/siguiente-folio")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public FolioPreviewResponse siguienteFolio() {
        return service.siguienteFolio();
    }

    @GetMapping("/{folio}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public VentaResponse obtener(@PathVariable String folio) {
        return service.obtener(folio);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public VentaResponse registrar(@Valid @RequestBody VentaRequest request) {
        return service.registrar(request);
    }

    @PatchMapping("/{folio}/cancelar")
    @PreAuthorize("hasRole('ADMIN')")
    public VentaResponse cancelar(@PathVariable String folio) {
        return service.cancelar(folio);
    }
}
