package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record HistorialPrecioResponse(
        Long id,
        BigDecimal precioCompraAnterior,
        BigDecimal precioCompraNuevo,
        BigDecimal precioVentaAnterior,
        BigDecimal precioVentaNuevo,
        LocalDateTime fechaRegistro,
        String registroPor) {}
