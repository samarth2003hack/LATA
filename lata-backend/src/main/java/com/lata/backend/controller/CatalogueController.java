package com.lata.backend.controller;

import com.lata.backend.dto.TailoringServiceResponse;
import com.lata.backend.service.CatalogueService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CatalogueController {

    private final CatalogueService catalogueService;

    @GetMapping("/services")
    public List<TailoringServiceResponse> getServices(
            @RequestParam(required = false) String category) {
        return catalogueService.getServices(category);
    }
}