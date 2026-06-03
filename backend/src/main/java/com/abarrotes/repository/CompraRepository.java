package com.abarrotes.repository;

import com.abarrotes.entity.Compra;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface CompraRepository extends JpaRepository<Compra, String>, JpaSpecificationExecutor<Compra> {}
