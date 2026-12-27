package com.lata.backend.repository;

import com.lata.backend.dto.OrderSummary;
import com.lata.backend.entity.CustomerOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.Lock;
import java.util.Optional;

public interface CustomerOrderRepository extends JpaRepository<CustomerOrder, Long> {
    List<CustomerOrder> findByAccountIdOrderByCreatedAtDesc(String accountId);

    long countByCustomerIdAndStatus(Long customerId, String status);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select o from CustomerOrder o where o.id = :id")
    Optional<CustomerOrder> findForUpdate(@Param("id") Long id);
    @Query("""
            select new com.lata.backend.dto.OrderSummary(
                o.id, o.status, o.channel, o.paymentStatus,
                c.fullName, c.phone,
                o.shippingFeeInr + sum(i.unitPriceInr * i.quantity),
                o.createdAt)
            from OrderItem i
            join i.order o
            join o.customer c
            where (:status is null or o.status = :status)
            group by o.id, o.status, o.channel, o.paymentStatus,
                     c.fullName, c.phone, o.shippingFeeInr, o.createdAt
            order by o.createdAt desc
            """)
    List<OrderSummary> findSummaries(@Param("status") String status);
}