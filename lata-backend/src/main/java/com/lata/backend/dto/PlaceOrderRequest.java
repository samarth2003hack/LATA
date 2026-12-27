package com.lata.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.util.List;

public record PlaceOrderRequest(
        @NotNull @Valid CustomerInfo customer,
        @NotNull @Pattern(regexp = "website|whatsapp") String channel,
        @NotNull @Pattern(regexp = "pickup|local_delivery|courier") String deliveryMethod,
        String shipAddressLine,
        String shipCity,
        @Pattern(regexp = "[0-9]{6}") String shipPincode,
        @Size(max = 500) String notes,
        @NotEmpty @Size(max = 20) List<@NotNull @Valid Item> items
) {
    @AssertTrue(message = "shipAddressLine is required for delivery")
    public boolean isAddressProvided() {
        return "pickup".equals(deliveryMethod)
                || (shipAddressLine != null && !shipAddressLine.isBlank());
    }

    public record CustomerInfo(
            @NotBlank @Size(max = 100) String fullName,
            @NotNull @Pattern(regexp = "\\+[0-9]{10,15}") String phone,
            @Email String email
    ) {}

    public record Item(
            @NotNull @Pattern(regexp = "rtw|custom") String type,
            String sku,
            Long serviceId,
            String designCode,
            @Min(1) @Max(20) int quantity,
            @Size(max = 500) String notes,
            @Valid Measurements measurements
    ) {
        @AssertTrue(message = "rtw needs only sku; custom needs serviceId or designCode")
        public boolean isShapeValid() {
            if ("rtw".equals(type)) {
                return sku != null && serviceId == null
                        && designCode == null && measurements == null;
            }
            return sku == null && (serviceId != null || designCode != null);
        }
    }

    public record Measurements(
            @NotBlank @Size(max = 50) String profileName,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal bustIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal waistIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal hipIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal shoulderIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal sleeveLengthIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal armRoundIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal blouseLengthIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal frontNeckDepthIn,
            @Positive @Digits(integer = 3, fraction = 2) BigDecimal backNeckDepthIn,
            @Size(max = 500) String notes
    ) {}
}