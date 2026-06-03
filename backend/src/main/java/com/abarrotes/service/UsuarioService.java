package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.request.UsuarioRequest;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.UsuarioResponse;
import com.abarrotes.entity.Rol;
import com.abarrotes.entity.Usuario;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.RolRepository;
import com.abarrotes.repository.UsuarioRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import com.abarrotes.util.SpecificationUtil;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;
    private final RolRepository rolRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(
            UsuarioRepository repository, RolRepository rolRepository, PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.rolRepository = rolRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public PageResponse<UsuarioResponse> listar(int page, int size, String sort, String busqueda, Short estatusId) {
        Specification<Usuario> spec = SpecificationUtil.and(
                SpecificationUtil.likeIgnoreCase("username", busqueda),
                SpecificationUtil.equal("estatusId", estatusId));
        Page<Usuario> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toUsuario));
    }

    @Transactional(readOnly = true)
    public UsuarioResponse obtener(Long id) {
        return EntityMapper.toUsuario(getOrThrow(id));
    }

    @Transactional
    public UsuarioResponse crear(UsuarioRequest request) {
        if (request.password() == null || request.password().isBlank()) {
            throw new BusinessException("La contraseña es obligatoria al crear usuario");
        }
        if (repository.existsByUsername(request.username())) {
            throw new BusinessException("El nombre de usuario ya existe");
        }
        Usuario u = new Usuario();
        mapRequest(u, request, true);
        u.setFechaRegistro(LocalDateTime.now());
        u.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toUsuario(repository.save(u));
    }

    @Transactional
    public UsuarioResponse actualizar(Long id, UsuarioRequest request) {
        Usuario u = getOrThrow(id);
        if (repository.existsByUsernameAndIdNot(request.username(), id)) {
            throw new BusinessException("El nombre de usuario ya existe");
        }
        mapRequest(u, request, false);
        u.setUltimaModificacion(LocalDateTime.now());
        u.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toUsuario(repository.save(u));
    }

    @Transactional
    public UsuarioResponse cambiarEstatus(Long id, EstatusRequest request) {
        Usuario u = getOrThrow(id);
        u.setEstatusId(request.estatusId());
        u.setUltimaModificacion(LocalDateTime.now());
        u.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toUsuario(repository.save(u));
    }

    private void mapRequest(Usuario u, UsuarioRequest request, boolean isNew) {
        u.setUsername(request.username());
        u.setNombre(request.nombre());
        u.setEstatusId(request.estatusId());
        if (request.password() != null && !request.password().isBlank()) {
            u.setPasswordHash(passwordEncoder.encode(request.password()));
        } else if (isNew) {
            throw new BusinessException("La contraseña es obligatoria");
        }
        Set<Rol> roles = new HashSet<>();
        for (String roleName : request.roles()) {
            Rol rol = rolRepository
                    .findByNombre(roleName)
                    .orElseThrow(() -> new BusinessException("Rol no válido: " + roleName, HttpStatus.BAD_REQUEST));
            roles.add(rol);
        }
        u.setRoles(roles);
    }

    private Usuario getOrThrow(Long id) {
        return repository.findById(id).orElseThrow(() -> new BusinessException("Usuario no encontrado"));
    }

    @Transactional(readOnly = true)
    public void validarVendedorActivo(String username) {
        Usuario u = repository
                .findByUsername(username)
                .orElseThrow(() -> new BusinessException("Vendedor no encontrado"));
        if (u.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
            throw new BusinessException("El vendedor no está activo");
        }
    }

    @Transactional(readOnly = true)
    public List<com.abarrotes.dto.response.OpcionResponse> opcionesVendedores() {
        return repository.findAll().stream()
                .filter(u -> u.getEstatusId() == CatalogIds.ESTATUS_ACTIVO)
                .map(u -> new com.abarrotes.dto.response.OpcionResponse(u.getUsername(), u.getNombre()))
                .toList();
    }
}
