package com.abarrotes.dto.response;

import java.math.BigDecimal;

public record DetalleCompraResponse(
        Long id,
        String productoCodigo,
        String productoNombre,
        Integer cantidad,
        BigDecimal costoUnitario,
        BigDecimal subtotal) {}
