package com.abarrotes.controller;

import com.abarrotes.dto.request.CategoriaRequest;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.response.CategoriaResponse;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.service.CategoriaService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/categorias")
public class CategoriaController {

    private final CategoriaService service;

    public CategoriaController(CategoriaService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<CategoriaResponse> listar(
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

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public CategoriaResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public CategoriaResponse crear(@Valid @RequestBody CategoriaRequest request) {
        return service.crear(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public CategoriaResponse actualizar(@PathVariable Long id, @Valid @RequestBody CategoriaRequest request) {
        return service.actualizar(id, request);
    }

    @PatchMapping("/{id}/estatus")
    @PreAuthorize("hasRole('ADMIN')")
    public CategoriaResponse cambiarEstatus(@PathVariable Long id, @Valid @RequestBody EstatusRequest request) {
        return service.cambiarEstatus(id, request);
    }
}
