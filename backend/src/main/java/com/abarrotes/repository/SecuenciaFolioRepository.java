package com.abarrotes.repository;

import com.abarrotes.entity.SecuenciaFolio;
import jakarta.persistence.LockModeType;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface SecuenciaFolioRepository extends JpaRepository<SecuenciaFolio, String> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT s FROM SecuenciaFolio s WHERE s.entidad = :entidad")
    Optional<SecuenciaFolio> findByEntidadForUpdate(@Param("entidad") String entidad);

    Optional<SecuenciaFolio> findByEntidad(String entidad);
}
