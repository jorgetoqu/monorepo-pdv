package com.abarrotes.dto.response;

import java.time.LocalDateTime;

public record CategoriaResponse(
        Long id,
        String nombre,
        String descripcion,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        LocalDateTime ultimaModificacion,
        String modificadoPor) {}
