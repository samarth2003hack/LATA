package com.lata.backend.service;

import com.lata.backend.entity.InventoryMovement;
import com.lata.backend.entity.Product;
import com.lata.backend.entity.ProductVariant;
import com.lata.backend.repository.InventoryMovementRepository;
import com.lata.backend.repository.ProductRepository;
import com.lata.backend.repository.ProductVariantRepository;
import jakarta.validation.constraints.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminProductService {

    private final ProductRepository products;
    private final ProductVariantRepository variants;
    private final InventoryMovementRepository movements;
    private final ImageStorage storage;

    public record NewProduct(
            @NotBlank @Size(max = 100) String name,
            @NotNull @Pattern(regexp = "blouse|kurti|saree|lehenga|dress|other") String category,
            @Size(max = 500) String description) {}

    public record NewVariant(
            @NotNull @Pattern(regexp = "[A-Z0-9-]{4,40}") String sku,
            @NotNull @Pattern(regexp = "XS|S|M|L|XL|XXL|XXXL|FREE") String size,
            @NotBlank @Size(max = 30) String color,
            @NotNull @Positive @Digits(integer = 8, fraction = 2) BigDecimal priceInr,
            @Min(0) @Max(1000) int stockQty) {}

    public record ProductRow(Long id, String name, String category, String imageUrl) {}

    @Transactional(readOnly = true)
    public List<ProductRow> list() {
        return products.findAllByOrderByName().stream()
                .map(p -> new ProductRow(p.getId(), p.getName(), p.getCategory(), p.getImageUrl()))
                .toList();
    }

    @Transactional
    public Long create(NewProduct request) {
        Product product = products.save(Product.create(
                request.name().trim(), request.category(), request.description()));
        return product.getId();
    }

    @Transactional
    public void addVariant(Long productId, NewVariant request) {
        Product product = products.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        // The database requires lowercase colours
        ProductVariant variant = variants.save(ProductVariant.create(product, request.sku(),
                request.size(), request.color().trim().toLowerCase(),
                request.priceInr(), request.stockQty()));

        if (request.stockQty() > 0) {
            movements.save(InventoryMovement.restock(variant, request.stockQty()));
        }
    }
    @Transactional
    public String saveImage(Long productId, MultipartFile file) throws IOException {
        Product product = products.findById(productId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Product not found"));

        product.changeImage(storage.save("products", file));
        return product.getImageUrl();
    }
}