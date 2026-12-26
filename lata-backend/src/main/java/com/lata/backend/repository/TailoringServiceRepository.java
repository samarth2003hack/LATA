package com.lata.backend.repository;

import com.lata.backend.entity.TailoringService;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TailoringServiceRepository extends JpaRepository<TailoringService, Long> {

    List<TailoringService> findByActiveTrueOrderByName();

    List<TailoringService> findByCategoryAndActiveTrueOrderByName(String category);
}