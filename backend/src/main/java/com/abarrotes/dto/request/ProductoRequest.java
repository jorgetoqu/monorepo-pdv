package com.abarrotes.dto.request;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;

public record ProductoRequest(
        @NotBlank @Size(max = 30) String codigoInterno,
        @Size(max = 50) String codigoBarras,
        @NotBlank @Size(max = 150) String nombre,
        @Size(max = 500) String descripcion,
        @Size(max = 500) String urlImagen,
        @NotNull Long categoriaId,
        @Size(max = 20) String proveedorFolio,
        @NotNull @DecimalMin("0") BigDecimal precioCompra,
        @NotNull @DecimalMin(value = "0.01", message = "El precio de venta debe ser mayor que 0") BigDecimal precioVenta,
        @NotNull @Min(0) Integer stockActual,
        @NotNull @Min(0) Integer stockMinimo,
        @NotNull Short estatusId) {}
