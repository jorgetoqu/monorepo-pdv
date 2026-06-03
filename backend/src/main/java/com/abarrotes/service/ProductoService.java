package com.abarrotes.service;

import com.abarrotes.domain.CatalogIds;
import com.abarrotes.dto.request.EstatusRequest;
import com.abarrotes.dto.request.ProductoRequest;
import com.abarrotes.dto.response.OpcionResponse;
import com.abarrotes.dto.response.PageResponse;
import com.abarrotes.dto.response.ProductoDetalleResponse;
import com.abarrotes.dto.response.ProductoResponse;
import com.abarrotes.entity.HistorialPrecio;
import com.abarrotes.entity.Producto;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.mapper.EntityMapper;
import com.abarrotes.repository.CategoriaRepository;
import com.abarrotes.repository.HistorialPrecioRepository;
import com.abarrotes.repository.ProductoRepository;
import com.abarrotes.security.SecurityUtils;
import com.abarrotes.util.PageableUtil;
import jakarta.persistence.criteria.Predicate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductoService {

    private final ProductoRepository repository;
    private final CategoriaRepository categoriaRepository;
    private final HistorialPrecioRepository historialPrecioRepository;

    public ProductoService(
            ProductoRepository repository,
            CategoriaRepository categoriaRepository,
            HistorialPrecioRepository historialPrecioRepository) {
        this.repository = repository;
        this.categoriaRepository = categoriaRepository;
        this.historialPrecioRepository = historialPrecioRepository;
    }

    @Transactional(readOnly = true)
    public PageResponse<ProductoResponse> listar(
            int page,
            int size,
            String sort,
            String busqueda,
            Short estatusId,
            Boolean bajoStock,
            Long categoriaId,
            Boolean soloActivosConStock) {
        Specification<Producto> spec = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            if (busqueda != null && !busqueda.isBlank()) {
                String pattern = "%" + busqueda.toLowerCase() + "%";
                predicates.add(cb.or(
                        cb.like(cb.lower(root.get("nombre")), pattern),
                        cb.like(cb.lower(root.get("codigoInterno")), pattern),
                        cb.like(cb.lower(root.get("codigoBarras")), pattern)));
            }
            if (estatusId != null) {
                predicates.add(cb.equal(root.get("estatusId"), estatusId));
            } else if (Boolean.TRUE.equals(soloActivosConStock)) {
                predicates.add(cb.equal(root.get("estatusId"), CatalogIds.ESTATUS_ACTIVO));
            }
            if (categoriaId != null) {
                predicates.add(cb.equal(root.get("categoriaId"), categoriaId));
            }
            if (Boolean.TRUE.equals(bajoStock)) {
                predicates.add(cb.lessThanOrEqualTo(root.get("stockActual"), root.get("stockMinimo")));
            }
            if (Boolean.TRUE.equals(soloActivosConStock)) {
                predicates.add(cb.greaterThan(root.get("stockActual"), 0));
            }
            return cb.and(predicates.toArray(new Predicate[0]));
        };
        Page<Producto> result = repository.findAll(spec, PageableUtil.of(page, size, sort));
        return PageResponse.from(result.map(EntityMapper::toProducto));
    }

    public List<OpcionResponse> opciones() {
        Specification<Producto> spec = (root, query, cb) -> cb.equal(root.get("estatusId"), CatalogIds.ESTATUS_ACTIVO);
        return repository.findAll(spec).stream()
                .map(p -> new OpcionResponse(p.getCodigoInterno(), p.getNombre() + " (" + p.getStockActual() + ")"))
                .toList();
    }

    @Transactional(readOnly = true)
    public ProductoDetalleResponse obtener(String codigo) {
        Producto p = getOrThrow(codigo);
        var historial = historialPrecioRepository.findByProductoCodigoOrderByFechaRegistroDesc(codigo);
        return EntityMapper.toProductoDetalle(p, historial);
    }

    @Transactional
    public ProductoResponse crear(ProductoRequest request) {
        if (repository.existsByCodigoInterno(request.codigoInterno())) {
            throw new BusinessException("El código interno ya existe");
        }
        validateBarras(request.codigoBarras(), request.codigoInterno());
        validateCategoria(request.categoriaId());
        Producto p = new Producto();
        mapRequest(p, request, true);
        p.setFechaRegistro(LocalDateTime.now());
        p.setRegistroPor(SecurityUtils.currentUsername());
        return EntityMapper.toProducto(repository.save(p));
    }

    @Transactional
    public ProductoResponse actualizar(String codigo, ProductoRequest request) {
        Producto p = getOrThrow(codigo);
        if (!p.getCodigoInterno().equals(request.codigoInterno())) {
            throw new BusinessException("No se puede cambiar el código interno");
        }
        validateBarras(request.codigoBarras(), codigo);
        validateCategoria(request.categoriaId());
        registrarHistorialSiCambioPrecio(p, request);
        mapRequest(p, request, false);
        p.setUltimaModificacion(LocalDateTime.now());
        p.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toProducto(repository.save(p));
    }

    @Transactional
    public ProductoResponse cambiarEstatus(String codigo, EstatusRequest request) {
        Producto p = getOrThrow(codigo);
        p.setEstatusId(request.estatusId());
        p.setUltimaModificacion(LocalDateTime.now());
        p.setModificadoPor(SecurityUtils.currentUsername());
        return EntityMapper.toProducto(repository.save(p));
    }

    Producto getActivoOrThrow(String codigo) {
        Producto p = getOrThrow(codigo);
        if (p.getEstatusId() != CatalogIds.ESTATUS_ACTIVO) {
            throw new BusinessException("El producto no está activo");
        }
        return p;
    }

    Producto getOrThrow(String codigo) {
        return repository.findById(codigo).orElseThrow(() -> new BusinessException("Producto no encontrado"));
    }

    private void registrarHistorialSiCambioPrecio(Producto p, ProductoRequest request) {
        boolean compraChanged = p.getPrecioCompra().compareTo(request.precioCompra()) != 0;
        boolean ventaChanged = p.getPrecioVenta().compareTo(request.precioVenta()) != 0;
        if (!compraChanged && !ventaChanged) {
            return;
        }
        HistorialPrecio h = new HistorialPrecio();
        h.setProductoCodigo(p.getCodigoInterno());
        h.setPrecioCompraAnterior(p.getPrecioCompra());
        h.setPrecioCompraNuevo(request.precioCompra());
        h.setPrecioVentaAnterior(p.getPrecioVenta());
        h.setPrecioVentaNuevo(request.precioVenta());
        h.setFechaRegistro(LocalDateTime.now());
        h.setRegistroPor(SecurityUtils.currentUsername());
        historialPrecioRepository.save(h);
    }

    private void mapRequest(Producto p, ProductoRequest request, boolean isNew) {
        if (isNew) {
            p.setCodigoInterno(request.codigoInterno());
            p.setStockActual(request.stockActual());
        }
        p.setCodigoBarras(request.codigoBarras());
        p.setNombre(request.nombre());
        p.setDescripcion(request.descripcion());
        p.setUrlImagen(request.urlImagen());
        p.setCategoriaId(request.categoriaId());
        p.setProveedorFolio(request.proveedorFolio());
        p.setPrecioCompra(request.precioCompra());
        p.setPrecioVenta(request.precioVenta());
        p.setStockMinimo(request.stockMinimo());
        p.setEstatusId(request.estatusId());
    }

    private void validateBarras(String codigoBarras, String codigoInterno) {
        if (codigoBarras != null
                && !codigoBarras.isBlank()
                && repository.existsByCodigoBarrasAndCodigoInternoNot(codigoBarras, codigoInterno)) {
            throw new BusinessException("El código de barras ya está registrado");
        }
    }

    private void validateCategoria(Long categoriaId) {
        categoriaRepository.findById(categoriaId).orElseThrow(() -> new BusinessException("Categoría no válida"));
    }
}
