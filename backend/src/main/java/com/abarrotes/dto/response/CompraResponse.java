package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record CompraResponse(
        String folio,
        String proveedorFolio,
        String proveedorNombre,
        LocalDate fechaCompra,
        String referencia,
        BigDecimal total,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        List<DetalleCompraResponse> detalles) {}
