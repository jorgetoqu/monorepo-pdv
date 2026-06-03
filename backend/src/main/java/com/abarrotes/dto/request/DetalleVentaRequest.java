package com.abarrotes.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record DetalleVentaRequest(
        @NotBlank String productoCodigo,
        @NotNull @Min(1) Integer cantidad,
        @NotNull @DecimalMin(value = "0.01") BigDecimal precioUnitario) {}
