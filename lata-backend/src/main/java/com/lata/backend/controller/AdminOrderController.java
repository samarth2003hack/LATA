package com.lata.backend.controller;

import com.lata.backend.dto.OrderSummary;
import com.lata.backend.service.AdminOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.lata.backend.dto.OrderDetails;


import java.util.List;

@RestController
@RequestMapping("/api/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final AdminOrderService adminOrderService;

    @GetMapping
    public List<OrderSummary> getOrders(
            @RequestParam(required = false) String status) {
        return adminOrderService.getOrders(status);
    }
    @GetMapping("/{id}")
    public OrderDetails getOrder(@PathVariable Long id) {
        return adminOrderService.getOrder(id);
    }

    public record StatusUpdate(@jakarta.validation.constraints.NotBlank String status) {}

    public record PriceUpdate(
            @jakarta.validation.constraints.NotNull
            @jakarta.validation.constraints.Positive
            @jakarta.validation.constraints.Digits(integer = 8, fraction = 2)
            java.math.BigDecimal unitPriceInr) {}

    @PatchMapping("/{id}/items/{itemId}/price")
    @ResponseStatus(org.springframework.http.HttpStatus.NO_CONTENT)
    public void changePrice(@PathVariable Long id, @PathVariable Long itemId,
                            @jakarta.validation.Valid @RequestBody PriceUpdate update) {
        adminOrderService.changePrice(id, itemId, update.unitPriceInr());
    }

    @PatchMapping("/{id}/status")
    @ResponseStatus(org.springframework.http.HttpStatus.NO_CONTENT)
    public void updateStatus(@PathVariable Long id,
                             @jakarta.validation.Valid @RequestBody StatusUpdate update) {
        adminOrderService.updateStatus(id, update.status());
    }
}