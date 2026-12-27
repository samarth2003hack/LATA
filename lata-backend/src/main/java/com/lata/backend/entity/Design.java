package com.lata.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "designs")
@Getter
@NoArgsConstructor
public class Design {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "design_code", nullable = false, unique = true)
    private String designCode;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "service_id", nullable = false)
    private TailoringService service;

    @Column(nullable = false)
    private String title;

    private String description;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "price_inr", precision = 10, scale = 2)
    private BigDecimal priceInr;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    public void changeImage(String imageUrl) {
        this.imageUrl = imageUrl;
    }
    public static Design create(String designCode, TailoringService service, String title,
                                String description, BigDecimal priceInr, boolean featured) {
        Design design = new Design();
        design.designCode = designCode;
        design.service = service;
        design.title = title;
        design.description = description;
        design.priceInr = priceInr;
        design.featured = featured;
        return design;
    }
    public void update(String title, String description, BigDecimal priceInr,
                       boolean featured, boolean active) {
        this.title = title;
        this.description = description;
        this.priceInr = priceInr;
        this.featured = featured;
        this.active = active;
    }
}