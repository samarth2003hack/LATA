package com.lata.backend.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record OrderSummary(
        Long orderId,
        String status,
        String channel,
        String paymentStatus,
        String customerName,
        String customerPhone,
        BigDecimal totalInr,
        Instant createdAt
) {}