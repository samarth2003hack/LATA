package com.lata.backend.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "measurement_profiles")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class MeasurementProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "profile_name", nullable = false)
    private String profileName;

    @Setter @Column(name = "bust_in", precision = 5, scale = 2)
    private BigDecimal bustIn;

    @Setter @Column(name = "waist_in", precision = 5, scale = 2)
    private BigDecimal waistIn;

    @Setter @Column(name = "hip_in", precision = 5, scale = 2)
    private BigDecimal hipIn;

    @Setter @Column(name = "shoulder_in", precision = 5, scale = 2)
    private BigDecimal shoulderIn;

    @Setter @Column(name = "sleeve_length_in", precision = 5, scale = 2)
    private BigDecimal sleeveLengthIn;

    @Setter @Column(name = "arm_round_in", precision = 5, scale = 2)
    private BigDecimal armRoundIn;

    @Setter @Column(name = "blouse_length_in", precision = 5, scale = 2)
    private BigDecimal blouseLengthIn;

    @Setter @Column(name = "front_neck_depth_in", precision = 5, scale = 2)
    private BigDecimal frontNeckDepthIn;

    @Setter @Column(name = "back_neck_depth_in", precision = 5, scale = 2)
    private BigDecimal backNeckDepthIn;

    @Setter
    private String notes;

    @Setter @Column(name = "taken_on", nullable = false)
    private LocalDate takenOn = LocalDate.now();

    @Column(name = "created_at", insertable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private Instant updatedAt;

    public MeasurementProfile(Customer customer, String profileName) {
        this.customer = customer;
        this.profileName = profileName;
    }
}