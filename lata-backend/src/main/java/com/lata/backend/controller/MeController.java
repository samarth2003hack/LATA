package com.lata.backend.controller;

import com.lata.backend.dto.MyOrder;
import com.lata.backend.dto.PlaceOrderRequest;
import com.lata.backend.service.MyOrderService;
import com.lata.backend.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/me")
@RequiredArgsConstructor
public class MeController {

    private final OrderService orderService;
    private final MyOrderService myOrderService;

    @GetMapping
    public Map<String, String> me(@AuthenticationPrincipal Jwt jwt) {
        return Map.of(
                "name", String.valueOf(jwt.getClaimAsString("name")),
                "email", String.valueOf(jwt.getClaimAsString("email")));
    }

    @GetMapping("/orders")
    public List<MyOrder> orders(@AuthenticationPrincipal Jwt jwt) {
        return myOrderService.list(jwt.getSubject());
    }

    @PostMapping("/orders")
    @ResponseStatus(HttpStatus.CREATED)
    public OrderService.PlacedOrder placeOrder(@AuthenticationPrincipal Jwt jwt,
                                               @Valid @RequestBody PlaceOrderRequest request) {
        return orderService.placeOrder(request, jwt.getSubject());
    }
}
