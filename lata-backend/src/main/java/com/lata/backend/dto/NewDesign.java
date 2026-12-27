package com.lata.backend.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record NewDesign(
        @NotNull @Pattern(regexp = "LAT-[A-Z]{2}[0-9]{2,3}",
                message = "Design code must look like LAT-BR02") String designCode,
        @NotNull Long serviceId,
        @NotBlank @Size(max = 100) String title,
        @Size(max = 500) String description,
        @Positive @Digits(integer = 8, fraction = 2) BigDecimal priceInr,
        boolean featured
) {}