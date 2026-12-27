package com.lata.backend.controller;

import com.lata.backend.service.DesignImageService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/designs")
public class AdminDesignController {

    private final DesignImageService images;

    public AdminDesignController(DesignImageService images) {
        this.images = images;
    }

    @PostMapping(value = "/{code}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Map<String, String> uploadImage(@PathVariable String code,
                                           @RequestParam("file") MultipartFile file)
            throws IOException {
        return Map.of("imageUrl", images.saveImage(code, file));
    }
}