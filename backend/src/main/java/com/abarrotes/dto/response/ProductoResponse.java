package com.abarrotes.dto.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record ProductoResponse(
        String codigoInterno,
        String codigoBarras,
        String nombre,
        String descripcion,
        String urlImagen,
        Long categoriaId,
        String categoriaNombre,
        String proveedorFolio,
        String proveedorNombre,
        BigDecimal precioCompra,
        BigDecimal precioVenta,
        Integer stockActual,
        Integer stockMinimo,
        boolean bajoStock,
        Short estatusId,
        String estatusValor,
        LocalDateTime fechaRegistro,
        String registroPor,
        LocalDateTime ultimaModificacion,
        String modificadoPor) {}
