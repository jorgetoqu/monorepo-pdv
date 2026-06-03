package com.abarrotes.dto.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;

public record CompraRequest(
        @NotBlank String proveedorFolio,
        @NotNull LocalDate fechaCompra,
        String referencia,
        @NotEmpty @Valid List<DetalleCompraRequest> detalles) {}
