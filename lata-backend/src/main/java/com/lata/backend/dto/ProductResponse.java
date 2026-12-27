package com.lata.backend.dto;

import com.lata.backend.entity.Product;
import com.lata.backend.entity.ProductVariant;

import java.math.BigDecimal;
import java.util.List;
import java.util.Comparator;

public record ProductResponse(
        Long id,
        String name,
        String category,
        String description,
        String imageUrl,
        List<VariantResponse> variants
) {
    public record VariantResponse(
            String sku,
            String size,
            String color,
            BigDecimal priceInr,
            boolean inStock,
            boolean fewLeft
    ) {
        public static VariantResponse from(ProductVariant variant) {
            int stock = variant.getStockQty();

            return new VariantResponse(
                    variant.getSku(),
                    variant.getSize(),
                    variant.getColor(),
                    variant.getPriceInr(),
                    stock > 0,
                    stock > 0 && stock <= variant.getReorderLevel()
            );
        }
    }

    private static final List<String> SIZE_ORDER =
            List.of("XS", "S", "M", "L", "XL", "XXL", "XXXL", "FREE");

    public static ProductResponse from(Product product, List<ProductVariant> variants) {
        List<VariantResponse> sorted = variants.stream()
                .sorted(Comparator.comparing(ProductVariant::getColor)
                        .thenComparingInt(v -> SIZE_ORDER.indexOf(v.getSize())))
                .map(VariantResponse::from)
                .toList();

        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getCategory(),
                product.getDescription(),
                product.getImageUrl(),
                sorted
        );
    }
}