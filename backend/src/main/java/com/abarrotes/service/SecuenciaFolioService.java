package com.abarrotes.service;

import com.abarrotes.entity.SecuenciaFolio;
import com.abarrotes.repository.SecuenciaFolioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class SecuenciaFolioService {

    public static final String ENTIDAD_PROVEEDOR = "PROVEEDOR";
    public static final String ENTIDAD_COMPRA = "COMPRA";
    public static final String ENTIDAD_VENTA = "VENTA";
    public static final String ENTIDAD_MOVIMIENTO = "MOVIMIENTO";

    private final SecuenciaFolioRepository repository;

    public SecuenciaFolioService(SecuenciaFolioRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public String peekNextFolio(String entidad, String prefix) {
        SecuenciaFolio seq = repository
                .findByEntidad(entidad)
                .orElseThrow(() -> new IllegalStateException("Secuencia no configurada: " + entidad));
        long next = seq.getUltimoValor() + 1;
        return prefix + String.format("%05d", next);
    }

    @Transactional
    public String nextFolio(String entidad, String prefix) {
        SecuenciaFolio seq = repository
                .findByEntidadForUpdate(entidad)
                .orElseThrow(() -> new IllegalStateException("Secuencia no configurada: " + entidad));
        long next = seq.getUltimoValor() + 1;
        seq.setUltimoValor(next);
        repository.save(seq);
        return prefix + String.format("%05d", next);
    }
}
