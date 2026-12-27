package com.lata.backend.repository;

import com.lata.backend.entity.MeasurementProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface MeasurementProfileRepository extends JpaRepository<MeasurementProfile, Long> {

    Optional<MeasurementProfile> findByCustomerIdAndProfileName(Long customerId,
                                                                String profileName);
}