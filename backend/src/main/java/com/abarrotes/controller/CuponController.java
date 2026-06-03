package com.abarrotes.controller;

import com.abarrotes.dto.request.CuponRequest;
import com.abarrotes.dto.request.CuponValidarRequest;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.response.CuponResponse;
import com.abarrotes.dto.response.CuponValidarResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.service.CuponService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/cupones")
public class CuponController {

    private final CuponService service;

    public CuponController(CuponService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public PageResponse<CuponResponse> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String busqueda,
            @RequestParam(required = false) Short estatusId) {
        return service.listar(page, size, sort, busqueda, estatusId);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CuponResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public CuponResponse crear(@Valid @RequestBody CuponRequest request) {
        return service.crear(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CuponResponse actualizar(@PathVariable Long id, @Valid @RequestBody CuponRequest request) {
        return service.actualizar(id, request);
    }

    @PatchMapping("/{id}/estatus")
    @PreAuthorize("hasRole('ADMIN')")
    public CuponResponse cambiarEstatus(@PathVariable Long id, @Valid @RequestBody EstatusRequest request) {
        return service.cambiarEstatus(id, request);
    }

    @PostMapping("/validar")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public CuponValidarResponse validar(@Valid @RequestBody CuponValidarRequest request) {
        return service.validar(request);
    }
}
