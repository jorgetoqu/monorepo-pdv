package com.abarrotes.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record DetalleCompraRequest(
        @NotBlank String productoCodigo,
        @NotNull @Min(1) Integer cantidad,
        @NotNull @DecimalMin("0") BigDecimal costoUnitario) {}
