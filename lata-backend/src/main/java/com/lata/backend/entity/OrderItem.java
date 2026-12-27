package com.lata.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "order_items")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "order_id", nullable = false)
    private CustomerOrder order;

    @Column(name = "item_type", nullable = false)
    private String itemType;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "variant_id")
    private ProductVariant variant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "service_id")
    private TailoringService service;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "design_id")
    private Design design;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "measurement_profile_id")
    private MeasurementProfile measurementProfile;

    @Column(nullable = false)
    private int quantity;

    @Column(name = "unit_price_inr", nullable = false, precision = 10, scale = 2)
    private BigDecimal unitPriceInr;

    @Column(name = "customization_notes")
    private String customizationNotes;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    public void changePrice(BigDecimal unitPriceInr) {
        this.unitPriceInr = unitPriceInr;
    }

    public static OrderItem rtw(CustomerOrder order, ProductVariant variant, int quantity) {
        OrderItem item = new OrderItem();
        item.order = order;
        item.itemType = "rtw";
        item.variant = variant;
        item.quantity = quantity;
        item.unitPriceInr = variant.getPriceInr();
        return item;
    }

    public static OrderItem custom(CustomerOrder order, TailoringService service,
                                   Design design, MeasurementProfile profile,
                                   int quantity, String notes) {
        OrderItem item = new OrderItem();
        item.order = order;
        item.itemType = "custom";
        item.service = service;
        item.design = design;
        item.measurementProfile = profile;
        item.quantity = quantity;
        item.customizationNotes = notes;
        item.unitPriceInr = design != null && design.getPriceInr() != null
                ? design.getPriceInr()
                : service.getBasePriceInr();
        return item;
    }
}