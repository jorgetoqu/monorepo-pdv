package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.CuponRequest;
import com.abarrotes.dto.request.CuponValidarRequest;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.response.CuponResponse;
import com.abarrotes.dto.response.CuponValidarResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.entity.Cupon;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.CuponRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import com.abarrotes.util.SpecificationUtil;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CuponService {

    private final CuponRepository repository;
    private final PosCalculoService posCalculoService;

    public CuponService(CuponRepository repository, PosCalculoService posCalculoService) {
        this.repository = repository;
        this.posCalculoService = posCalculoService;
    }

    @Transactional(readOnly = true)
    public PageResponse<CuponResponse> listar(int page, int size, String sort, String busqueda, Short estatusId) {
        Specification<Cupon> spec = SpecificationUtil.and(
                SpecificationUtil.likeIgnoreCase("codigo", busqueda),
                SpecificationUtil.equal("estatusId", estatusId));
        Page<Cupon> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toCupon));
    }

    @Transactional(readOnly = true)
    public CuponResponse obtener(Long id) {
        return EntityMapper.toCupon(getOrThrow(id));
    }

    @Transactional
    public CuponResponse crear(CuponRequest request) {
        validateFechas(request.fechaInicio(), request.fechaFin());
        if (repository.existsByCodigoIgnoreCase(request.codigo())) {
            throw new BusinessException("El código de cupón ya existe");
        }
        Cupon c = new Cupon();
        mapRequest(c, request);
        c.setUsosActuales(0);
        c.setFechaRegistro(LocalDateTime.now());
        c.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toCupon(repository.save(c));
    }

    @Transactional
    public CuponResponse actualizar(Long id, CuponRequest request) {
        validateFechas(request.fechaInicio(), request.fechaFin());
        Cupon c = getOrThrow(id);
        if (repository.existsByCodigoIgnoreCaseAndIdNot(request.codigo(), id)) {
            throw new BusinessException("El código de cupón ya existe");
        }
        mapRequest(c, request);
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCupon(repository.save(c));
    }

    @Transactional
    public CuponResponse cambiarEstatus(Long id, EstatusRequest request) {
        Cupon c = getOrThrow(id);
        c.setEstatusId(request.estatusId());
        c.setUltimaModificacion(LocalDateTime.now());
        c.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toCupon(repository.save(c));
    }

    @Transactional(readOnly = true)
    public CuponValidarResponse validar(CuponValidarRequest request) {
        Cupon cupon = getValidoOrThrow(request.codigo());
        BigDecimal descuento = posCalculoService.calcularDescuentoCupon(cupon, request.subtotal());
        return new CuponValidarResponse(cupon.getCodigo(), descuento, "Cupón aplicado correctamente");
    }

    @Transactional
    public BigDecimal aplicarCupon(String codigo, BigDecimal subtotal) {
        if (codigo == null || codigo.isBlank()) {
            return BigDecimal.ZERO;
        }
        Cupon cupon = getValidoOrThrow(codigo);
        BigDecimal descuento = posCalculoService.calcularDescuentoCupon(cupon, subtotal);
        cupon.setUsosActuales(cupon.getUsosActuales() + 1);
        repository.save(cupon);
        return descuento;
    }

    private Cupon getValidoOrThrow(String codigo) {
        Cupon cupon = repository
                .findByCodigoIgnoreCase(codigo.trim())
                .orElseThrow(() -> new BusinessException("Cupón no encontrado"));
        if (cupon.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
            throw new BusinessException("El cupón no está activo");
        }
        LocalDate hoy = LocalDate.now();
        if (hoy.isBefore(cupon.getFechaInicio()) || hoy.isAfter(cupon.getFechaFin())) {
            throw new BusinessException("El cupón no está vigente");
        }
        if (cupon.getUsosMaximos() != null && cupon.getUsosActuales() >= cupon.getUsosMaximos()) {
            throw new BusinessException("El cupón ha alcanzado el límite de usos");
        }
        return cupon;
    }

    private void validateFechas(LocalDate inicio, LocalDate fin) {
        if (fin.isBefore(inicio)) {
            throw new BusinessException("La fecha fin debe ser posterior a la fecha inicio");
        }
    }

    private void mapRequest(Cupon c, CuponRequest request) {
        c.setCodigo(request.codigo().trim().toUpperCase());
        c.setTipo(request.tipo());
        c.setValor(request.valor());
        c.setFechaInicio(request.fechaInicio());
        c.setFechaFin(request.fechaFin());
        c.setUsosMaximos(request.usosMaximos());
        c.setEstatusId(request.estatusId());
    }

    private Cupon getOrThrow(Long id) {
        return repository.findById(id).orElseThrow(() -> new BusinessException("Cupón no encontrado"));
    }
}
