package com.lata.backend.repository;

import com.lata.backend.entity.ProductVariant;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface ProductVariantRepository extends JpaRepository<ProductVariant, Long> {
    @Modifying
    @Query("update ProductVariant v set v.stockQty = v.stockQty + :quantity where v.id = :id")
    int releaseStock(@Param("id") Long id, @Param("quantity") int quantity);

    @EntityGraph(attributePaths = "product")
    @Query("""
            select v from ProductVariant v
            where v.active = true
              and v.product.active = true
              and (:productId is null or v.product.id = :productId)
              and (:category is null or v.product.category = :category)
              and (:size is null or v.size = :size)
              and (:color is null or v.color = :color)
              and (:inStockOnly = false or v.stockQty > 0)
            order by v.product.name, v.color, v.id
            """)
    List<ProductVariant> search(@Param("productId") Long productId,
                                @Param("category") String category,
                                @Param("size") String size,
                                @Param("color") String color,
                                @Param("inStockOnly") boolean inStockOnly);
    @Modifying
    @Query("""
            update ProductVariant v
            set v.stockQty = v.stockQty - :quantity
            where v.id = :id
              and v.active = true
              and v.stockQty >= :quantity
            """)
    int reserveStock(@Param("id") Long id,
                     @Param("quantity") int quantity);

    java.util.Optional<ProductVariant> findBySku(String sku);
}