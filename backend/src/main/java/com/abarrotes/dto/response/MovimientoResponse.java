package com.abarrotes.dto.response;

import java.time.LocalDateTime;

public record MovimientoResponse(
        String folio,
        String productoCodigo,
        String productoNombre,
        Short tipoMovimientoId,
        String tipoMovimientoValor,
        Integer cantidad,
        Integer existenciaAnterior,
        Integer existenciaNueva,
        String referencia,
        String motivo,
        LocalDateTime fechaRegistro,
        String registroPor) {}
