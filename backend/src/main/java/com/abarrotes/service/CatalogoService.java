package com.abarrotes.service;

import com.abarrotes.dto.response.CatalogoItemResponse;
import com.abarrotes.exception.BusinessException;
import com.abarrotes.repository.*;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class CatalogoService {

    private final CatEstatusGeneralRepository estatusGeneralRepository;
    private final CatTipoMovimientoRepository tipoMovimientoRepository;
    private final CatMetodoPagoRepository metodoPagoRepository;
    private final CatEstatusOperacionRepository estatusOperacionRepository;

    public CatalogoService(
            CatEstatusGeneralRepository estatusGeneralRepository,
            CatTipoMovimientoRepository tipoMovimientoRepository,
            CatMetodoPagoRepository metodoPagoRepository,
            CatEstatusOperacionRepository estatusOperacionRepository) {
        this.estatusGeneralRepository = estatusGeneralRepository;
        this.tipoMovimientoRepository = tipoMovimientoRepository;
        this.metodoPagoRepository = metodoPagoRepository;
        this.estatusOperacionRepository = estatusOperacionRepository;
    }

    public List<CatalogoItemResponse> listar(String tipo) {
        return switch (tipo.toLowerCase()) {
            case "estatus-general" -> estatusGeneralRepository.findAll().stream()
                    .map(c -> new CatalogoItemResponse(c.getId(), c.getValor()))
                    .toList();
            case "tipo-movimiento" -> tipoMovimientoRepository.findAll().stream()
                    .map(c -> new CatalogoItemResponse(c.getId(), c.getValor()))
                    .toList();
            case "metodo-pago" -> metodoPagoRepository.findAll().stream()
                    .map(c -> new CatalogoItemResponse(c.getId(), c.getValor()))
                    .toList();
            case "estatus-operacion" -> estatusOperacionRepository.findAll().stream()
                    .map(c -> new CatalogoItemResponse(c.getId(), c.getValor()))
                    .toList();
            default -> throw new BusinessException("Tipo de catálogo no válido: " + tipo);
        };
    }
}
