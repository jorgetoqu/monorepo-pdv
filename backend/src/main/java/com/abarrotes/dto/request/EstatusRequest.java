package com.abarrotes.dto.request;

import jakarta.validation.constraints.NotNull;

public record EstatusRequest(@NotNull Short estatusId) {}
