package com.abarrotes.controller;

import com.abarrotes.dto.response.CatalogoItemResponse;
import com.abarrotes.service.CatalogoService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/catalogos")
public class CatalogoController {

    private final CatalogoService catalogoService;

    public CatalogoController(CatalogoService catalogoService) {
        this.catalogoService = catalogoService;
    }

    @GetMapping("/{tipo}")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<CatalogoItemResponse> listar(@PathVariable String tipo) {
        return catalogoService.listar(tipo);
    }
}
