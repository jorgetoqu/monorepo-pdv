package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.CategoriaRequest;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.response.CategoriaResponse;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.entity.Categoria;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.CategoriaRepository;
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
public class CategoriaService {

    private final CategoriaRepository repository;

    public CategoriaService(CategoriaRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public PageResponse<CategoriaResponse> listar(int page, int size, String sort, String busqueda, Short estatusId) {
        Specification<Categoria> spec = SpecificationUtil.and(
                SpecificationUtil.likeIgnoreCase("nombre", busqueda),
                SpecificationUtil.equal("estatusId", estatusId));
        Page<Categoria> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toCategoria));
    }

    public List<OpcionResponse> opciones() {
        return repository.findByEstatusIdOrderByNombreAsc(CatalogIds.ESTATUS_ACTIVO).stream()
                .map(c -> new OpcionResponse(String.valueOf(c.getId()), c.getNombre()))
                .toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse obtener(Long id) {
        return EntityMapper.toCategoria(getOrThrow(id));
    }

    @Transactional
    public CategoriaResponse crear(CategoriaRequest request) {
        if (repository.existsByNombre(request.nombre())) {
            throw new BusinessException("El nombre de categoría ya existe");
        }
        Categoria c = new Categoria();
        mapRequest(c, request);
        c.setFechaRegistro(LocalDateTime.now());
        c.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toCategoria(repository.save(c));
    }

    @Transactional
    public CategoriaResponse actualizar(Long id, CategoriaRequest request) {
        Categoria c = getOrThrow(id);
        if (repository.existsByNombreAndIdNot(request.nombre(), id)) {
            throw new BusinessException("El nombre de categoría ya existe");
        }
        mapRequest(c, request);
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCategoria(repository.save(c));
    }

    @Transactional
    public CategoriaResponse cambiarEstatus(Long id, EstatusRequest request) {
        Categoria c = getOrThrow(id);
        c.setEstatusId(request.estatusId());
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCategoria(repository.save(c));
    }

    private void mapRequest(Categoria c, CategoriaRequest request) {
        c.setNombre(request.nombre());
        c.setDescripcion(request.descripcion());
        c.setEstatusId(request.estatusId());
    }

    private Categoria getOrThrow(Long id) {
        return repository.findById(id).orElseThrow(() -> new BusinessException("Categoría no encontrada"));
    }
}
