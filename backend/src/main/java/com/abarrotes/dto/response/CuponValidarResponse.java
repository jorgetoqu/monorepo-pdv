package com.abarrotes.dto.response;

import java.math.BigDecimal;

public record CuponValidarResponse(String codigo, BigDecimal descuento, String mensaje) {}
