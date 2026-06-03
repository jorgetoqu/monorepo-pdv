package com.abarrotes.repository;

import com.abarrotes.entity.Cliente;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ClienteRepository extends JpaRepository<Cliente, Long>, JpaSpecificationExecutor<Cliente> {

    boolean existsByNombreAndIdNot(String nombre, Long id);

    boolean existsByNombre(String nombre);

    List<Cliente> findByEstatusIdOrderByNombreAsc(Short estatusId);

    java.util.Optional<Cliente> findFirstByEsMostradorTrue();
}
