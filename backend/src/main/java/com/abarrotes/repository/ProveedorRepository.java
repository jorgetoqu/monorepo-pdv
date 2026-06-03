package com.abarrotes.repository;

import com.abarrotes.entity.Proveedor;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ProveedorRepository extends JpaRepository<Proveedor, String>, JpaSpecificationExecutor<Proveedor> {

    List<Proveedor> findByEstatusIdOrderByNombreComercialAsc(Short estatusId);
}
