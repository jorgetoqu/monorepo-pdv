package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record VentasDiaResponse(BigDecimal totalVentas, long cantidadVentas, List<VentaResponse> ventas) {}
