package com.lata.backend.controller;

import com.lata.backend.dto.PlaceOrderRequest;
import com.lata.backend.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderService.PlacedOrder placeOrder(
            @Valid @RequestBody PlaceOrderRequest request) {
        return orderService.placeOrder(request);
    }
}