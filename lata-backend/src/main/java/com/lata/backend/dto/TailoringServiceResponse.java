package com.lata.backend.dto;

import com.lata.backend.entity.TailoringService;

import java.math.BigDecimal;

public record TailoringServiceResponse(
        Long id,
        String name,
        String category,
        String description,
        BigDecimal basePriceInr,
        Integer estimatedDays
) {
    public static TailoringServiceResponse from(TailoringService service) {
        return new TailoringServiceResponse(
                service.getId(),
                service.getName(),
                service.getCategory(),
                service.getDescription(),
                service.getBasePriceInr(),
                service.getEstimatedDays()
        );
    }
}