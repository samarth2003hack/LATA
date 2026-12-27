package com.lata.backend.controller;

import com.lata.backend.service.AdminStockService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/variants")
@RequiredArgsConstructor
public class AdminStockController {

    private final AdminStockService stock;

    public record Restock(@Min(1) @Max(1000) int quantity) {}

    @GetMapping
    public List<AdminStockService.StockRow> list() {
        return stock.list();
    }

    @PostMapping("/{sku}/restock")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void restock(@PathVariable String sku, @Valid @RequestBody Restock request) {
        stock.restock(sku, request.quantity());
    }
}