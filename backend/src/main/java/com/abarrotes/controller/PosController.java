package com.abarrotes.controller;

import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.service.UsuarioService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/pos")
public class PosController {

    private final UsuarioService usuarioService;

    public PosController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping("/vendedores")
    @PreAuthorize("hasAnyRole('ADMIN','CAJERO')")
    public List<OpcionResponse> vendedores() {
        return usuarioService.opcionesVendedores();
    }
}
