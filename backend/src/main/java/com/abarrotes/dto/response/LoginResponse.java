package com.abarrotes.dto.response;

import java.util.List;

public record LoginResponse(String token, String username, String nombre, List<String> roles) {}
