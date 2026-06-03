package com.abarrotes.dto.request;

import com.abarrotes.domain.CuponTipo;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public record CuponRequest(
        @NotBlank @Size(max = 30) String codigo,
        @NotNull CuponTipo tipo,
        @NotNull @DecimalMin("0.01") BigDecimal valor,
        @NotNull LocalDate fechaInicio,
        @NotNull LocalDate fechaFin,
        @Min(1) Integer usosMaximos,
        @NotNull Short estatusId) {}
