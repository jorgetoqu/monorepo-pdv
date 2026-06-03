package com.abarrotes.dto.response;

import java.math.BigDecimal;

public record VentaSuspendidaDetalleResponse(
        Long id,
        String productoCodigo,
        String productoNombre,
        String urlImagen,
        Integer cantidad,
        BigDecimal precioUnitario,
        BigDecimal subtotal) {}
