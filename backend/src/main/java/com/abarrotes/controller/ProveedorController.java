package com.abarrotes.controller;

import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.request.ProveedorRequest;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.ProveedorResponse;
import com.abarrotes.service.ProveedorService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/proveedores")
public class ProveedorController {

    private final ProveedorService service;

    public ProveedorController(ProveedorService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<ProveedorResponse> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String busqueda,
            @RequestParam(required = false) Short estatusId) {
        return service.listar(page, size, sort, busqueda, estatusId);
    }

    @GetMapping("/opciones")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<OpcionResponse> opciones() {
        return service.opciones();
    }

    @GetMapping("/{folio}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public ProveedorResponse obtener(@PathVariable String folio) {
        return service.obtener(folio);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ProveedorResponse crear(@Valid @RequestBody ProveedorRequest request) {
        return service.crear(request);
    }

    @PutMapping("/{folio}")
    @PreAuthorize("hasRole('ADMIN')")
    public ProveedorResponse actualizar(@PathVariable String folio, @Valid @RequestBody ProveedorRequest request) {
        return service.actualizar(folio, request);
    }

    @PatchMapping("/{folio}/estatus")
    @PreAuthorize("hasRole('ADMIN')")
    public ProveedorResponse cambiarEstatus(@PathVariable String folio, @Valid @RequestBody EstatusRequest request) {
        return service.cambiarEstatus(folio, request);
    }
}
