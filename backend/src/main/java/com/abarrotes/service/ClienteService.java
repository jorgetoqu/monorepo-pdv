package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.domain.PosConstants;
import com.abarrotes.dto.request.ClienteRequest;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.response.ClienteResponse;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.entity.Cliente;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.ClienteRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import com.abarrotes.util.SpecificationUtil;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ClienteService {

    private final ClienteRepository repository;

    public ClienteService(ClienteRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public PageResponse<ClienteResponse> listar(int page, int size, String sort, String busqueda, Short estatusId) {
        Specification<Cliente> spec = SpecificationUtil.and(
                SpecificationUtil.likeIgnoreCase("nombre", busqueda),
                SpecificationUtil.equal("estatusId", estatusId));
        Page<Cliente> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toCliente));
    }

    public List<OpcionResponse> opciones() {
        return repository.findByEstatusIdOrderByNombreAsc(CatalogIds.ESTATUS_ACTIVO).stream()
                .map(c -> new OpcionResponse(String.valueOf(c.getId()), c.getNombre()))
                .toList();
    }

    @Transactional(readOnly = true)
    public ClienteResponse obtener(Long id) {
        return EntityMapper.toCliente(getOrThrow(id));
    }

    @Transactional
    public ClienteResponse crear(ClienteRequest request) {
        if (repository.existsByNombre(request.nombre())) {
            throw new BusinessException("El nombre de cliente ya existe");
        }
        Cliente c = new Cliente();
        mapRequest(c, request);
        c.setEsMostrador(false);
        c.setFechaRegistro(LocalDateTime.now());
        c.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toCliente(repository.save(c));
    }

    @Transactional
    public ClienteResponse actualizar(Long id, ClienteRequest request) {
        Cliente c = getOrThrow(id);
        if (c.isEsMostrador()) {
            throw new BusinessException("No se puede modificar el cliente mostrador");
        }
        if (repository.existsByNombreAndIdNot(request.nombre(), id)) {
            throw new BusinessException("El nombre de cliente ya existe");
        }
        mapRequest(c, request);
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCliente(repository.save(c));
    }

    @Transactional
    public ClienteResponse cambiarEstatus(Long id, EstatusRequest request) {
        Cliente c = getOrThrow(id);
        if (c.isEsMostrador()) {
            throw new BusinessException("No se puede desactivar el cliente mostrador");
        }
        c.setEstatusId(request.estatusId());
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCliente(repository.save(c));
    }

    Cliente getActivoOrThrow(Long id) {
        Cliente c = getOrThrow(id);
        if (c.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
            throw new BusinessException("El cliente no está activo");
        }
        return c;
    }

    Cliente resolveCliente(Long clienteId) {
        if (clienteId == null) {
            return repository
                    .findFirstByEsMostradorTrue()
                    .orElseThrow(() -> new BusinessException("Cliente mostrador no configurado"));
        }
        return getActivoOrThrow(clienteId);
    }

    private void mapRequest(Cliente c, ClienteRequest request) {
        c.setNombre(request.nombre());
        c.setTelefono(request.telefono());
        c.setEstatusId(request.estatusId());
    }

    private Cliente getOrThrow(Long id) {
        return repository.findById(id).orElseThrow(() -> new BusinessException("Cliente no encontrado"));
    }
}
