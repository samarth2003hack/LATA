package com.lata.backend.service;

import com.lata.backend.dto.DesignResponse;
import com.lata.backend.dto.TailoringServiceResponse;
import com.lata.backend.entity.TailoringService;
import com.lata.backend.repository.DesignRepository;
import com.lata.backend.repository.TailoringServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CatalogueService {

    private final TailoringServiceRepository serviceRepository;
    private final DesignRepository designRepository;

    public List<TailoringServiceResponse> getServices(String category) {
        List<TailoringService> services = (category == null || category.isBlank())
                ? serviceRepository.findByActiveTrueOrderByName()
                : serviceRepository.findByCategoryAndActiveTrueOrderByName(category);

        return services.stream()
                .map(TailoringServiceResponse::from)
                .toList();
    }

    public List<DesignResponse> getDesigns(String category, Boolean featured) {
        String filter = (category == null || category.isBlank()) ? null : category;

        return designRepository.search(filter, featured).stream()
                .map(DesignResponse::from)
                .toList();
    }

    public DesignResponse getDesign(String designCode) {
        return designRepository.findByDesignCodeAndActiveTrue(designCode.toUpperCase())
                .map(DesignResponse::from)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Design not found: " + designCode));
    }
}