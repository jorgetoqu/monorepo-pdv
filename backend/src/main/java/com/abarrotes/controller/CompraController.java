package com.abarrotes.controller;

import com.abarrotes.dto.request.CompraRequest;
import com.abarrotes.dto.response.CompraResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.service.CompraService;
import jakarta.validation.Valid;
import java.time.LocalDate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/compras")
public class CompraController {

    private final CompraService service;

    public CompraController(CompraService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<CompraResponse> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String proveedorFolio,
            @RequestParam(required = false) Short estatusId,
            @RequestParam(required = false) LocalDate desde,
            @RequestParam(required = false) LocalDate hasta) {
        return service.listar(page, size, sort, proveedorFolio, estatusId, desde, hasta);
    }

    @GetMapping("/{folio}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public CompraResponse obtener(@PathVariable String folio) {
        return service.obtener(folio);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public CompraResponse registrar(@Valid @RequestBody CompraRequest request) {
        return service.registrar(request);
    }

    @PatchMapping("/{folio}/cancelar")
    @PreAuthorize("hasRole('ADMIN')")
    public CompraResponse cancelar(@PathVariable String folio) {
        return service.cancelar(folio);
    }
}
