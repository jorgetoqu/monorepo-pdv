package com.abarrotes.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ProveedorRequest(
        @NotBlank @Size(max = 150) String nombreComercial,
        @Size(max = 200) String razonSocial,
        @Size(max = 20) String telefono,
        @Email @Size(max = 150) String email,
        @Size(max = 150) String contactoPrincipal,
        @Size(max = 300) String direccion,
        @NotNull Short estatusId) {}
