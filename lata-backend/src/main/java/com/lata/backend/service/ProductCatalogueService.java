package com.lata.backend.service;

import com.lata.backend.dto.ProductResponse;
import com.lata.backend.entity.ProductVariant;
import com.lata.backend.repository.ProductVariantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductCatalogueService {

    private final ProductVariantRepository variantRepository;

    public List<ProductResponse> getProducts(String category, String size,
                                             String color, boolean inStockOnly) {
        List<ProductVariant> variants = variantRepository.search(
                null,
                clean(category),
                size == null || size.isBlank() ? null : size.trim().toUpperCase(),
                color == null || color.isBlank() ? null : color.trim().toLowerCase(),
                inStockOnly);

        return group(variants);
    }

    public ProductResponse getProduct(Long id) {
        List<ProductVariant> variants =
                variantRepository.search(id, null, null, null, false);

        return group(variants).stream()
                .findFirst()
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found: " + id));
    }

    private List<ProductResponse> group(List<ProductVariant> variants) {
        return variants.stream()
                .collect(Collectors.groupingBy(
                        v -> v.getProduct().getId(),
                        LinkedHashMap::new,
                        Collectors.toList()))
                .values().stream()
                .map(list -> ProductResponse.from(list.get(0).getProduct(), list))
                .toList();
    }

    private String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}