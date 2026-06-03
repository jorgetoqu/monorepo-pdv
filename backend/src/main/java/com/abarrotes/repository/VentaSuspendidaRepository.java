package com.abarrotes.repository;

import com.abarrotes.entity.VentaSuspendida;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface VentaSuspendidaRepository
        extends JpaRepository<VentaSuspendida, Long>, JpaSpecificationExecutor<VentaSuspendida> {

    List<VentaSuspendida> findByCajeroUsernameOrderByFechaSuspendidaDesc(String cajeroUsername);
}
