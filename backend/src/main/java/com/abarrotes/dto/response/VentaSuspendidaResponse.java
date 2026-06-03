package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record VentaSuspendidaResponse(
        Long id,
        String cajeroUsername,
        Long clienteId,
        String clienteNombre,
        String vendedorUsername,
        Short metodoPagoId,
        String notas,
        String cuponCodigo,
        BigDecimal descuento,
        BigDecimal subtotal,
        BigDecimal montoIva,
        BigDecimal total,
        boolean aplicarIva,
        LocalDateTime fechaSuspendida,
        List<VentaSuspendidaDetalleResponse> detalles) {}
