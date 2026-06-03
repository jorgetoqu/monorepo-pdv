package com.abarrotes.dto.response;

import com.abarrotes.domain.CuponTipo;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public record CuponResponse(
        Long id,
        String codigo,
        CuponTipo tipo,
        BigDecimal valor,
        LocalDate fechaInicio,
        LocalDate fechaFin,
        Integer usosMaximos,
        Integer usosActuales,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        LocalDateTime ultimaModificacion,
        String modificadoPor) {}
