package com.lata.backend.service;

import com.lata.backend.dto.NewDesign;
import com.lata.backend.entity.Design;
import com.lata.backend.entity.TailoringService;
import com.lata.backend.repository.DesignRepository;
import com.lata.backend.repository.TailoringServiceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.lata.backend.dto.DesignUpdate;
import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DesignAdminService {

    private final DesignRepository designs;
    private final TailoringServiceRepository services;

    @Transactional
    public void create(NewDesign request) {
        if (designs.existsByDesignCode(request.designCode())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Design code already used: " + request.designCode());
        }

        TailoringService service = services.findById(request.serviceId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Service not found"));

        designs.save(Design.create(request.designCode(), service, request.title().trim(),
                request.description(), request.priceInr(), request.featured()));
    }
    public record AdminDesign(String designCode, String title, String description,
                              BigDecimal priceInr, boolean featured, boolean active) {}

    @Transactional(readOnly = true)
    public List<AdminDesign> list() {
        return designs.findAllByOrderByDesignCode().stream()
                .map(d -> new AdminDesign(d.getDesignCode(), d.getTitle(), d.getDescription(),
                        d.getPriceInr(), d.isFeatured(), d.isActive()))
                .toList();
    }

    @Transactional
    public void update(String designCode, DesignUpdate request) {
        Design design = designs.findByDesignCode(designCode)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Design not found: " + designCode));

        design.update(request.title().trim(), request.description(), request.priceInr(),
                request.featured(), request.active());
    }
}