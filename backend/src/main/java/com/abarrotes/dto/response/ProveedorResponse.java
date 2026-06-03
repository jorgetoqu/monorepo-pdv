package com.abarrotes.dto.response;

import java.time.LocalDateTime;

public record ProveedorResponse(
        String folio,
        String nombreComercial,
        String razonSocial,
        String telefono,
        String email,
        String contactoPrincipal,
        String direccion,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        LocalDateTime ultimaModificacion,
        String modificadoPor) {}
