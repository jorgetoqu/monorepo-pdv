package com.abarrotes.service;

import com.abarrotes.domain.CuponTipo;
import com.abarrotes.domain.PosConstants;
import com.abarrotes.entity.Cupon;
import java.math.BigDecimal;
import java.math.RoundingMode;
import org.springframework.stereotype.Service;

@Service
public class PosCalculoService {

    public BigDecimal calcularDescuentoCupon(Cupon cupon, BigDecimal subtotal) {
        if (subtotal.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ZERO;
        }
        BigDecimal descuento =
                switch (cupon.getTipo()) {
                    case PORCENTAJE -> subtotal
                            .multiply(cupon.getValor())
                            .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
                    case FIJO -> cupon.getValor();
                };
        if (descuento.compareTo(subtotal) > 0) {
            return subtotal;
        }
        return descuento.setScale(2, RoundingMode.HALF_UP);
    }

    public BigDecimal calcularIva(BigDecimal subtotal, BigDecimal descuento, boolean aplicarIva) {
        if (!aplicarIva) {
            return BigDecimal.ZERO;
        }
        BigDecimal base = subtotal.subtract(descuento);
        if (base.compareTo(BigDecimal.ZERO) <= 0) {
            return BigDecimal.ZERO;
        }
        return base.multiply(PosConstants.IVA_PORCENTAJE)
                .divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
    }

    public BigDecimal calcularTotal(BigDecimal subtotal, BigDecimal descuento, BigDecimal montoIva) {
        return subtotal.subtract(descuento).add(montoIva).setScale(2, RoundingMode.HALF_UP);
    }
}
