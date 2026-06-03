package com.abarrotes.controller;

import com.abarrotes.dto.request.VentaSuspendidaRequest;
import com.abarrotes.dto.response.VentaSuspendidaResponse;
import com.abarrotes.service.VentaSuspendidaService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ventas/suspendidas")
public class VentaSuspendidaController {

    private final VentaSuspendidaService service;

    public VentaSuspendidaController(VentaSuspendidaService service) {
        this.service = service;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<VentaSuspendidaResponse> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public VentaSuspendidaResponse obtener(@PathVariable Long id) {
        return service.obtener(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public VentaSuspendidaResponse guardar(@Valid @RequestBody VentaSuspendidaRequest request) {
        return service.guardar(request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }
}
