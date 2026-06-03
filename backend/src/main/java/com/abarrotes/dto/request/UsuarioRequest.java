package com.abarrotes.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record UsuarioRequest(
        @NotBlank @Size(max = 50) String username,
        String password,
        @NotBlank @Size(max = 150) String nombre,
        @NotNull Short estatusId,
        @NotEmpty List<String> roles) {}
