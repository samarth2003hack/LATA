package com.lata.backend.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record DesignUpdate(
        @NotBlank @Size(max = 100) String title,
        @Size(max = 500) String description,
        @Positive @Digits(integer = 8, fraction = 2) BigDecimal priceInr,
        boolean featured,
        boolean active
) {}