package com.abarrotes.service;

import com.abarrotes.dto.request.LoginRequest;
import com.abarrotes.dto.response.LoginResponse;
import com.abarrotes.entity.Usuario;
import com.abarrotes.repository.UsuarioRepository;
import com.abarrotes.security.JwtService;
import java.util.List;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UsuarioRepository usuarioRepository;
    private final JwtService jwtService;

    public AuthService(
            AuthenticationManager authenticationManager,
            UsuarioRepository usuarioRepository,
            JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.usuarioRepository = usuarioRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password()));
        Usuario usuario = usuarioRepository.findByUsername(request.username()).orElseThrow();
        List<String> roles =
                usuario.getRoles().stream().map(r -> r.getNombre()).toList();
        String token = jwtService.generateToken(usuario.getUsername(), roles);
        return new LoginResponse(token, usuario.getUsername(), usuario.getNombre(), roles);
    }
}
