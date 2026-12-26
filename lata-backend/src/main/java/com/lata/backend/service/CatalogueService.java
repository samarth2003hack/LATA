package com.lata.backend.service;

import com.lata.backend.dto.TailoringServiceResponse;
import com.lata.backend.entity.TailoringService;
import com.lata.backend.repository.TailoringServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CatalogueService {

    private final TailoringServiceRepository serviceRepository;

    public List<TailoringServiceResponse> getServices(String category) {
        List<TailoringService> services = (category == null || category.isBlank())
                ? serviceRepository.findByActiveTrueOrderByName()
                : serviceRepository.findByCategoryAndActiveTrueOrderByName(category);

        return services.stream()
                .map(TailoringServiceResponse::from)
                .toList();
    }
}