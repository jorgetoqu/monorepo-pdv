package com.abarrotes.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record VentaRequest(
        @NotNull Short metodoPagoId,
        @NotEmpty @Valid List<DetalleVentaRequest> detalles,
        Long clienteId,
        String vendedorUsername,
        String notas,
        String cuponCodigo,
        Boolean aplicarIva,
        Long ventaSuspendidaId) {}
