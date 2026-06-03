package com.abarrotes.dto.response;

public record ProductoMasVendidoResponse(
        String productoCodigo, String productoNombre, long cantidadVendida, java.math.BigDecimal montoTotal) {}
