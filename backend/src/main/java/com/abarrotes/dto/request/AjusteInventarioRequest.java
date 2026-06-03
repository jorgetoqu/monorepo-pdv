package com.abarrotes.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record AjusteInventarioRequest(
        @NotBlank String productoCodigo,
        @NotBlank String tipo,
        @NotNull @Min(1) Integer cantidad,
        @NotBlank String motivo) {}
