package com.lata.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.Immutable;

import java.time.Instant;

@Entity
@Immutable
@Table(name = "inventory_movements")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class InventoryMovement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "variant_id", nullable = false)
    private ProductVariant variant;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_item_id")
    private OrderItem orderItem;

    @Column(name = "movement_type", nullable = false)
    private String movementType;

    @Column(name = "qty_change", nullable = false)
    private int qtyChange;

    private String note;

    @Column(name = "created_by")
    private Long createdBy;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    public static InventoryMovement sale(OrderItem item) {
        InventoryMovement movement = new InventoryMovement();
        movement.variant = item.getVariant();
        movement.orderItem = item;
        movement.movementType = "sale";
        movement.qtyChange = -item.getQuantity();
        movement.note = "Order " + item.getOrder().getId();
        return movement;
    }
    public static InventoryMovement returned(OrderItem item) {
        InventoryMovement movement = new InventoryMovement();
        movement.variant = item.getVariant();
        movement.orderItem = item;
        movement.movementType = "return";
        movement.qtyChange = item.getQuantity();
        movement.note = "Cancelled order " + item.getOrder().getId();
        return movement;
    }
    public static InventoryMovement restock(ProductVariant variant, int quantity) {
        InventoryMovement movement = new InventoryMovement();
        movement.variant = variant;
        movement.movementType = "restock";
        movement.qtyChange = quantity;
        movement.note = "Added from admin page";
        return movement;
    }
}