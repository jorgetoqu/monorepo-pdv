package com.abarrotes.dto.response;

import java.time.LocalDateTime;

public record ClienteResponse(
        Long id,
        String nombre,
        String telefono,
        boolean esMostrador,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        LocalDateTime ultimaModificacion,
        String modificadoPor) {}
