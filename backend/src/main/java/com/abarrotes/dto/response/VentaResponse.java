package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record VentaResponse(
        String folio,
        LocalDateTime fechaVenta,
        Short metodoPagoId,
        String metodoPagoValor,
        Long clienteId,
        String clienteNombre,
        String vendedorUsername,
        String notas,
        BigDecimal subtotal,
        BigDecimal descuento,
        BigDecimal montoIva,
        String cuponCodigo,
        BigDecimal total,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        List<DetalleVentaResponse> detalles) {}
