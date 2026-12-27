package com.lata.backend.controller;

import com.lata.backend.service.DesignImageService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import com.lata.backend.dto.NewDesign;
import com.lata.backend.service.DesignAdminService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;

import java.io.IOException;
import java.util.Map;
import com.lata.backend.dto.DesignUpdate;
import java.util.List;

@RestController
@RequestMapping("/api/admin/designs")
public class AdminDesignController {

    private final DesignImageService images;
    private final DesignAdminService designs;

    public AdminDesignController(DesignImageService images, DesignAdminService designs) {
        this.images = images;
        this.designs = designs;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public void create(@Valid @RequestBody NewDesign request) {
        designs.create(request);
    }

    @PostMapping(value = "/{code}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> uploadImage(@PathVariable String code,
                                           @RequestParam("file") MultipartFile file)
            throws IOException {
        return Map.of("imageUrl", images.saveImage(code, file));
    }
    @GetMapping
    public List<DesignAdminService.AdminDesign> list() {
        return designs.list();
    }

    @PatchMapping("/{code}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void update(@PathVariable String code, @Valid @RequestBody DesignUpdate request) {
        designs.update(code, request);
    }
}