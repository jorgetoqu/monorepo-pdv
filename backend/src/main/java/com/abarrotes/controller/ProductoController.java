package com.abarrotes.controller;

import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.request.ProductoRequest;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.ProductoDetalleResponse;
import com.abarrotes.dto.response.ProductoResponse;
import com.abarrotes.service.ProductoService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/productos")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public PageResponse<ProductoResponse> listar(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String sort,
            @RequestParam(required = false) String busqueda,
            @RequestParam(required = false) Short estatusId,
            @RequestParam(required = false) Boolean bajoStock,
            @RequestParam(required = false) Long categoriaId,
            @RequestParam(required = false) Boolean soloActivosConStock) {
        return service.listar(page, size, sort, busqueda, estatusId, bajoStock, categoriaId, soloActivosConStock);
    }

    @GetMapping("/opciones")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<OpcionResponse> opciones() {
        return service.opciones();
    }

    @GetMapping("/{codigo}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public ProductoDetalleResponse obtener(@PathVariable String codigo) {
        return service.obtener(codigo);
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ProductoResponse crear(@Valid @RequestBody ProductoRequest request) {
        return service.crear(request);
    }

    @PutMapping("/{codigo}")
    @PreAuthorize("hasRole('ADMIN')")
    public ProductoResponse actualizar(@PathVariable String codigo, @Valid @RequestBody ProductoRequest request) {
        return service.actualizar(codigo, request);
    }

    @PatchMapping("/{codigo}/estatus")
    @PreAuthorize("hasRole('ADMIN')")
    public ProductoResponse cambiarEstatus(@PathVariable String codigo, @Valid @RequestBody EstatusRequest request) {
        return service.cambiarEstatus(codigo, request);
    }
}
