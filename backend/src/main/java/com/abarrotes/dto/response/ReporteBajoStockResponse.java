package com.abarrotes.dto.response;

import java.util.List;

public record ReporteBajoStockResponse(List<ProductoResponse> productos, long total) {}
