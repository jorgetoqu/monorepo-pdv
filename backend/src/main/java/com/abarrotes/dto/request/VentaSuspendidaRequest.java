package com.abarrotes.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public record VentaSuspendidaRequest(
        Long clienteId,
        String vendedorUsername,
        Short metodoPagoId,
        String notas,
        String cuponCodigo,
        @NotNull Boolean aplicarIva,
        @NotEmpty @Valid List<DetalleVentaRequest> detalles) {}
