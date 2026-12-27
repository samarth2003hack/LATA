package com.lata.backend.repository;

import com.lata.backend.entity.Design;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface DesignRepository extends JpaRepository<Design, Long> {
    boolean existsByDesignCode(String designCode);
    Optional<Design> findByDesignCode(String designCode);
    List<Design> findAllByOrderByDesignCode();
    @EntityGraph(attributePaths = "service")
    @Query("""
            select d from Design d
            where d.active = true
              and (:category is null or d.service.category = :category)
              and (:featured is null or d.featured = :featured)
            order by d.designCode
            """)
    List<Design> search(@Param("category") String category,
                        @Param("featured") Boolean featured);

    @EntityGraph(attributePaths = "service")
    Optional<Design> findByDesignCodeAndActiveTrue(String designCode);
}