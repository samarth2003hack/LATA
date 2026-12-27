package com.lata.backend.service;

import com.lata.backend.dto.OrderSummary;
import com.lata.backend.entity.CustomerOrder;
import com.lata.backend.entity.InventoryMovement;
import com.lata.backend.entity.OrderItem;
import com.lata.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import com.lata.backend.dto.OrderDetails;

import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AdminOrderService {

    private static final Map<String, Set<String>> NEXT = Map.of(
            "pending", Set.of("confirmed", "cancelled"),
            "confirmed", Set.of("in_progress", "ready", "cancelled"),
            "in_progress", Set.of("ready", "cancelled"),
            "ready", Set.of("delivered", "cancelled"));

    private final CustomerOrderRepository orderRepository;
    private final OrderItemRepository itemRepository;
    private final ProductVariantRepository variantRepository;
    private final InventoryMovementRepository movementRepository;

    @Transactional(readOnly = true)
    public List<OrderSummary> getOrders(String status) {
        String filter = (status == null || status.isBlank()) ? null : status;
        return orderRepository.findSummaries(filter);
    }
    @Transactional(readOnly = true)
    public OrderDetails getOrder(Long orderId) {
        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found: " + orderId));
        return OrderDetails.from(order, itemRepository.findByOrderId(orderId));
    }

    @Transactional
    public void updateStatus(Long orderId, String newStatus) {
        CustomerOrder order = orderRepository.findForUpdate(orderId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found: " + orderId));

        if (!NEXT.getOrDefault(order.getStatus(), Set.of()).contains(newStatus)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Cannot change " + order.getStatus() + " to " + newStatus);
        }

        order.updateStatus(newStatus);

        if ("delivered".equals(newStatus) && "cod".equals(order.getPaymentMethod())) {
            order.markPaid();
        }
        if ("cancelled".equals(newStatus)) {
            returnStock(orderId);
        }
    }

    // Service prices are only a starting point until the shop has seen the item
    @Transactional
    public void changePrice(Long orderId, Long itemId, BigDecimal unitPriceInr) {
        // Lock the order so its status can't change while the price is saved
        CustomerOrder order = orderRepository.findForUpdate(orderId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found: " + orderId));

        if (!NEXT.containsKey(order.getStatus())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "The price of a " + order.getStatus() + " order cannot change");
        }

        OrderItem item = itemRepository.findById(itemId)
                .filter(i -> i.getOrder().getId().equals(orderId))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Item not found in this order"));

        if (item.getVariant() != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Ready-made prices cannot be changed here");
        }

        item.changePrice(unitPriceInr);
    }

    private void returnStock(Long orderId) {
        itemRepository.findByOrderId(orderId).stream()
                .filter(item -> item.getVariant() != null)
                .sorted(Comparator.comparing((OrderItem item) -> item.getVariant().getSku()))
                .forEach(item -> {
                    variantRepository.releaseStock(
                            item.getVariant().getId(), item.getQuantity());
                    movementRepository.save(InventoryMovement.returned(item));
                });
    }
}