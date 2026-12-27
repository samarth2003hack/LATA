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
}