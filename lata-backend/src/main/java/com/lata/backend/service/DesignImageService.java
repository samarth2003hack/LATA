package com.lata.backend.service;

import com.lata.backend.entity.Design;
import com.lata.backend.repository.DesignRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Service
public class DesignImageService {

    private final DesignRepository designs;
    private final Path designDir;

    public DesignImageService(DesignRepository designs,
                              @Value("${app.upload-dir:uploads}") String dir) {
        this.designs = designs;
        this.designDir = Path.of(dir).toAbsolutePath().resolve("designs");
    }

    @Transactional
    public String saveImage(String designCode, MultipartFile file) throws IOException {
        Design design = designs.findByDesignCodeAndActiveTrue(designCode)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Design not found: " + designCode));

        byte[] bytes = file.getBytes();
        String name = UUID.randomUUID() + "." + extensionOf(bytes);
        Files.write(designDir.resolve(name), bytes);

        design.changeImage("/uploads/designs/" + name);
        return design.getImageUrl();
    }

    // Decide the type from the content, not from the file name
    private String extensionOf(byte[] bytes) {
        String head = new String(bytes, 0, Math.min(bytes.length, 12),
                StandardCharsets.ISO_8859_1);

        if (head.startsWith("\u00FF\u00D8\u00FF")) return "jpg";
        if (head.startsWith("\u0089PNG")) return "png";
        if (head.startsWith("RIFF") && head.endsWith("WEBP")) return "webp";

        throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST, "Only JPG, PNG or WEBP images are allowed");
    }
}