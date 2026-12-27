package com.lata.backend.service;

import com.lata.backend.entity.InventoryMovement;
import com.lata.backend.entity.ProductVariant;
import com.lata.backend.repository.InventoryMovementRepository;
import com.lata.backend.repository.ProductVariantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminStockService {

    private final ProductVariantRepository variants;
    private final InventoryMovementRepository movements;

    public record StockRow(String sku, String productName, String size, String color,
                           int stockQty, int reorderLevel) {}

    @Transactional(readOnly = true)
    public List<StockRow> list() {
        return variants.search(null, null, null, null, false).stream()
                .map(v -> new StockRow(v.getSku(), v.getProduct().getName(), v.getSize(),
                        v.getColor(), v.getStockQty(), v.getReorderLevel()))
                .toList();
    }

    @Transactional
    public void restock(String sku, int quantity) {
        ProductVariant variant = variants.findBySku(sku)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "SKU not found: " + sku));

        variants.releaseStock(variant.getId(), quantity); // adds to the current stock
        movements.save(InventoryMovement.restock(variant, quantity));
    }
}