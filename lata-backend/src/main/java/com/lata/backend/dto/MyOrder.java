package com.lata.backend.dto;

import com.lata.backend.entity.CustomerOrder;
import com.lata.backend.entity.OrderItem;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

// What a customer sees about their own order: no address or measurements
public record MyOrder(Long orderId, String status, Instant createdAt,
                      BigDecimal totalInr, List<Line> items) {

    public record Line(String title, String detail, int quantity) {}

    public static MyOrder from(CustomerOrder order, List<OrderItem> items) {
        BigDecimal total = items.stream()
                .map(i -> i.getUnitPriceInr().multiply(BigDecimal.valueOf(i.getQuantity())))
                .reduce(order.getShippingFeeInr(), BigDecimal::add);

        List<Line> lines = items.stream()
                .map(OrderDetails.Item::from)
                .map(i -> new Line(i.title(), i.detail(), i.quantity()))
                .toList();

        return new MyOrder(order.getId(), order.getStatus(), order.getCreatedAt(), total, lines);
    }
}
