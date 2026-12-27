package com.lata.backend.service;

import com.lata.backend.dto.MyOrder;
import com.lata.backend.repository.CustomerOrderRepository;
import com.lata.backend.repository.OrderItemRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class MyOrderService {

    private final CustomerOrderRepository orders;
    private final OrderItemRepository items;

    @Transactional(readOnly = true)
    public List<MyOrder> list(String accountId) {
        // A missing id must never match the guest orders, whose account is empty
        Objects.requireNonNull(accountId, "accountId");

        return orders.findByAccountIdOrderByCreatedAtDesc(accountId).stream()
                .map(order -> MyOrder.from(order, items.findByOrderId(order.getId())))
                .toList();
    }
}
