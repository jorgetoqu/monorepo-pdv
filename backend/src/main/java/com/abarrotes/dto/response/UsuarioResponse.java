package com.abarrotes.dto.response;

import java.time.LocalDateTime;
import java.util.List;

public record UsuarioResponse(
        Long id,
        String username,
        String nombre,
        Short estatusId,
        String estatusValor,
        List<String> roles,
        LocalDateTime fechaRegistro,
        String registroPor) {}
