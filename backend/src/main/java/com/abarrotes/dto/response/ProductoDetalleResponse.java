package com.abarrotes.dto.response;

import java.util.List;

public record ProductoDetalleResponse(ProductoResponse producto, List<HistorialPrecioResponse> historialPrecios) {}
