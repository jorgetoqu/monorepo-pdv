package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.request.ProveedorRequest;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.ProveedorResponse;
import com.abarrotes.entity.Proveedor;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.ProveedorRepository;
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
public class ProveedorService {

    private final ProveedorRepository repository;
    private final SecuenciaFolioService secuenciaFolioService;

    public ProveedorService(ProveedorRepository repository, SecuenciaFolioService secuenciaFolioService) {
        this.repository = repository;
        this.secuenciaFolioService = secuenciaFolioService;
    }

    @Transactional(readOnly = true)
    public PageResponse<ProveedorResponse> listar(int page, int size, String sort, String busqueda, Short estatusId) {
        Specification<Proveedor> spec = SpecificationUtil.and(
                SpecificationUtil.likeIgnoreCase("nombreComercial", busqueda),
                SpecificationUtil.equal("estatusId", estatusId));
        Page<Proveedor> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toProveedor));
    }

    public List<OpcionResponse> opciones() {
        return repository.findByEstatusIdOrderByNombreComercialAsc(CatalogIds.ESTATUS_ACTIVO).stream()
                .map(p -> new OpcionResponse(p.getFolio(), p.getNombreComercial()))
                .toList();
    }

    @Transactional(readOnly = true)
    public ProveedorResponse obtener(String folio) {
        return EntityMapper.toProveedor(getOrThrow(folio));
    }

    @Transactional
    public ProveedorResponse crear(ProveedorRequest request) {
        Proveedor p = new Proveedor();
        p.setFolio(secuenciaFolioService.nextFolio(SecuenciaFolioService.ENTIDAD_PROVEEDOR, "PROV"));
        mapRequest(p, request);
        p.setFechaRegistro(LocalDateTime.now());
        p.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toProveedor(repository.save(p));
    }

    @Transactional
    public ProveedorResponse actualizar(String folio, ProveedorRequest request) {
        Proveedor p = getOrThrow(folio);
        mapRequest(p, request);
        p.setUltimaModificacion(LocalDateTime.now());
        p.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toProveedor(repository.save(p));
    }

    @Transactional
    public ProveedorResponse cambiarEstatus(String folio, EstatusRequest request) {
        Proveedor p = getOrThrow(folio);
        p.setEstatusId(request.estatusId());
        p.setUltimaModificacion(LocalDateTime.now());
        p.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toProveedor(repository.save(p));
    }

    private void mapRequest(Proveedor p, ProveedorRequest request) {
        p.setNombreComercial(request.nombreComercial());
        p.setRazonSocial(request.razonSocial());
        p.setTelefono(request.telefono());
        p.setEmail(request.email());
        p.setContactoPrincipal(request.contactoPrincipal());
        p.setDireccion(request.direccion());
        p.setEstatusId(request.estatusId());
    }

    Proveedor getOrThrow(String folio) {
        return repository.findById(folio).orElseThrow(() -> new BusinessException("Proveedor no encontrado"));
    }
}
