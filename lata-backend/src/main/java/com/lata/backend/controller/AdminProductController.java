package com.lata.backend.controller;

import com.lata.backend.service.AdminProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
public class AdminProductController {

    private final AdminProductService products;

    @GetMapping
    public List<AdminProductService.ProductRow> list() {
        return products.list();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, Long> create(@Valid @RequestBody AdminProductService.NewProduct request) {
        return Map.of("id", products.create(request));
    }

    @PostMapping("/{id}/variants")
    @ResponseStatus(HttpStatus.CREATED)
    public void addVariant(@PathVariable Long id,
                           @Valid @RequestBody AdminProductService.NewVariant request) {
        products.addVariant(id, request);
    }
}