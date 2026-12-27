package com.lata.backend.controller;

import com.lata.backend.service.AdminProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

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
    @PostMapping(value = "/{id}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> uploadImage(@PathVariable Long id,
                                           @RequestParam("file") MultipartFile file)
            throws IOException {
        return Map.of("imageUrl", products.saveImage(id, file));
    }
}