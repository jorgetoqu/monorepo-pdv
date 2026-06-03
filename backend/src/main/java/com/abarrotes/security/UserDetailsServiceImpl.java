package com.abarrotes.security;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.entity.Usuario;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.repository.UsuarioRepository;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UsuarioRepository usuarioRepository;

    public UserDetailsServiceImpl(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Usuario usuario =
                usuarioRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException(username));
        if (usuario.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
            throw new BusinessException("Usuario inactivo", HttpStatus.UNAUTHORIZED);
        }
        var authorities = usuario.getRoles().stream()
                .map(r -> new SimpleGrantedAuthority("ROLE_" + r.getNombre()))
                .collect(Collectors.toSet());
        return new User(usuario.getUsername(), usuario.getPasswordHash(), authorities);
    }
}
