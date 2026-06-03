package com.abarrotes.dto.response;

import java.math.BigDecimal;

public record DetalleVentaResponse(
        Long id,
        String productoCodigo,
        String productoNombre,
        Integer cantidad,
        BigDecimal precioUnitario,
        BigDecimal subtotal) {}
