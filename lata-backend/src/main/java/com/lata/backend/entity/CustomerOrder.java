package com.lata.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "orders")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class CustomerOrder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(nullable = false)
    private String channel;

    @Column(nullable = false)
    private String status = "pending";

    @Column(name = "payment_method", nullable = false)
    private String paymentMethod = "cod";

    @Column(name = "payment_status", nullable = false)
    private String paymentStatus = "pending";

    @Column(name = "paid_at")
    private Instant paidAt;

    @Column(name = "delivery_method", nullable = false)
    private String deliveryMethod;

    @Column(name = "ship_address_line")
    private String shipAddressLine;

    @Column(name = "ship_city")
    private String shipCity;

    @Column(name = "ship_pincode")
    private String shipPincode;

    @Column(name = "shipping_fee_inr", nullable = false, precision = 10, scale = 2)
    private BigDecimal shippingFeeInr = BigDecimal.ZERO;

    @Column(name = "courier_name")
    private String courierName;

    @Column(name = "tracking_number")
    private String trackingNumber;

    @Column(name = "due_date")
    private LocalDate dueDate;

    private String notes;

    // Google account that placed the order; empty for guest orders
    @Column(name = "account_id")
    private String accountId;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    public CustomerOrder(Customer customer, String channel, String deliveryMethod,
                         String shipAddressLine, String shipCity, String shipPincode,
                         String notes) {
        this.customer = customer;
        this.channel = channel;
        this.deliveryMethod = deliveryMethod;
        this.shipAddressLine = shipAddressLine;
        this.shipCity = shipCity;
        this.shipPincode = shipPincode;
        this.notes = notes;
    }
    public void assignAccount(String accountId) {
        this.accountId = accountId;
    }

    public void updateStatus(String newStatus) {
        this.status = newStatus;
    }

    public void markPaid() {
        this.paymentStatus = "paid";
        this.paidAt = Instant.now();
    }
}