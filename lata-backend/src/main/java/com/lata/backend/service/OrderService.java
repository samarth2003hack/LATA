package com.lata.backend.service;

import com.lata.backend.dto.PlaceOrderRequest;
import com.lata.backend.entity.*;
import com.lata.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {

    // Larger or repeat orders are arranged with the shop directly
    private static final int MAX_WAITING_ORDERS = 3;
    private static final int MAX_PIECES_PER_ORDER = 20;

    private final CustomerRepository customerRepository;
    private final CustomerOrderRepository orderRepository;
    private final OrderItemRepository itemRepository;
    private final ProductVariantRepository variantRepository;
    private final InventoryMovementRepository movementRepository;
    private final TailoringServiceRepository serviceRepository;
    private final DesignRepository designRepository;
    private final MeasurementProfileRepository profileRepository;

    public record PlacedOrder(Long orderId, String status,
                              String paymentMethod, BigDecimal totalInr) {}

    // Guest checkout
    @Transactional
    public PlacedOrder placeOrder(PlaceOrderRequest request) {
        return create(request, null);
    }

    // Signed-in checkout: accountId comes from the verified token, never from the request
    @Transactional
    public PlacedOrder placeOrder(PlaceOrderRequest request, String accountId) {
        return create(request, accountId);
    }

    private PlacedOrder create(PlaceOrderRequest request, String accountId) {
        PlaceOrderRequest.CustomerInfo info = request.customer();

        Customer customer = customerRepository.findByPhone(info.phone())
                .orElseGet(() -> customerRepository.save(new Customer(
                        info.fullName(), info.phone(), info.email(), request.channel())));

        if (request.items().stream().mapToInt(PlaceOrderRequest.Item::quantity).sum()
                > MAX_PIECES_PER_ORDER) {
            throw badRequest("For more than " + MAX_PIECES_PER_ORDER
                    + " pieces, please contact us on WhatsApp.");
        }

        if (orderRepository.countByCustomerIdAndStatus(customer.getId(), "pending")
                >= MAX_WAITING_ORDERS) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                    "You have orders waiting for confirmation. Please contact us on WhatsApp.");
        }

        CustomerOrder newOrder = new CustomerOrder(
                customer, request.channel(), request.deliveryMethod(),
                request.shipAddressLine(), request.shipCity(),
                request.shipPincode(), request.notes());
        newOrder.assignAccount(accountId);
        CustomerOrder order = orderRepository.save(newOrder);

        Map<String, MeasurementProfile> profiles = new HashMap<>();
        BigDecimal total = BigDecimal.ZERO;

        // Always lock stock in SKU order, so two orders can't deadlock
        List<PlaceOrderRequest.Item> items = request.items().stream()
                .sorted(Comparator.comparing(
                        (PlaceOrderRequest.Item i) -> Objects.toString(i.sku(), "")))
                .toList();

        for (PlaceOrderRequest.Item item : items) {
            OrderItem line = "rtw".equals(item.type())
                    ? readyMadeLine(order, item)
                    : customLine(order, customer, item, profiles);

            itemRepository.save(line);

            if ("rtw".equals(item.type())) {
                movementRepository.save(InventoryMovement.sale(line));
            }

            total = total.add(line.getUnitPriceInr()
                    .multiply(BigDecimal.valueOf(line.getQuantity())));
        }

        return new PlacedOrder(order.getId(), order.getStatus(),
                order.getPaymentMethod(), total);
    }

    private OrderItem readyMadeLine(CustomerOrder order, PlaceOrderRequest.Item item) {
        ProductVariant variant = variantRepository.findBySku(item.sku())
                .filter(v -> v.isActive() && v.getProduct().isActive())
                .orElseThrow(() -> badRequest("Unknown SKU: " + item.sku()));

        if (variantRepository.reserveStock(variant.getId(), item.quantity()) == 0) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Not enough stock for " + item.sku());
        }
        return OrderItem.rtw(order, variant, item.quantity());
    }

    private OrderItem customLine(CustomerOrder order, Customer customer,
                                 PlaceOrderRequest.Item item,
                                 Map<String, MeasurementProfile> profiles) {
        Design design = null;
        TailoringService service;

        if (item.designCode() != null) {
            design = designRepository
                    .findByDesignCodeAndActiveTrue(item.designCode().toUpperCase())
                    .orElseThrow(() -> badRequest("Unknown design: " + item.designCode()));
            service = design.getService();
            if (item.serviceId() != null && !item.serviceId().equals(service.getId())) {
                throw badRequest("Design does not belong to that service");
            }
        } else {
            service = serviceRepository.findById(item.serviceId())
                    .orElseThrow(() -> badRequest("Unknown service: " + item.serviceId()));
        }
        if (!service.isActive()) {
            throw badRequest("That service is not available");
        }

        MeasurementProfile profile = null;
        PlaceOrderRequest.Measurements m = item.measurements();
        if (m != null) {
            profile = profiles.computeIfAbsent(m.profileName(),
                    name -> saveProfile(customer, order, m));
        }

        return OrderItem.custom(order, service, design, profile,
                item.quantity(), item.notes());
    }

    private MeasurementProfile saveProfile(Customer customer, CustomerOrder order,
                                           PlaceOrderRequest.Measurements m) {
        // Public requests never overwrite saved measurements
        boolean taken = profileRepository
                .findByCustomerIdAndProfileName(customer.getId(), m.profileName())
                .isPresent();
        String name = taken
                ? m.profileName() + " (order " + order.getId() + ")"
                : m.profileName();

        MeasurementProfile p = new MeasurementProfile(customer, name);
        p.setBustIn(m.bustIn());
        p.setWaistIn(m.waistIn());
        p.setHipIn(m.hipIn());
        p.setShoulderIn(m.shoulderIn());
        p.setSleeveLengthIn(m.sleeveLengthIn());
        p.setArmRoundIn(m.armRoundIn());
        p.setBlouseLengthIn(m.blouseLengthIn());
        p.setFrontNeckDepthIn(m.frontNeckDepthIn());
        p.setBackNeckDepthIn(m.backNeckDepthIn());
        p.setNotes(m.notes());
        return profileRepository.save(p);
    }

    private ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}