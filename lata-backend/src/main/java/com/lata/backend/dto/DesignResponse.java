package com.lata.backend.dto;

import com.lata.backend.entity.Design;

import java.math.BigDecimal;

public record DesignResponse(
        String designCode,
        String title,
        String description,
        String imageUrl,
        String serviceName,
        String category,
        BigDecimal priceInr,
        boolean featured
) {
    public static DesignResponse from(Design design) {
        BigDecimal price = design.getPriceInr() != null
                ? design.getPriceInr()
                : design.getService().getBasePriceInr();

        return new DesignResponse(
                design.getDesignCode(),
                design.getTitle(),
                design.getDescription(),
                design.getImageUrl(),
                design.getService().getName(),
                design.getService().getCategory(),
                price,
                design.isFeatured()
        );
    }
}