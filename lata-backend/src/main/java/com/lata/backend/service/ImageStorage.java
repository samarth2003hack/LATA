package com.lata.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;

@Component
public class ImageStorage {

    private final Path uploadDir;

    public ImageStorage(@Value("${app.upload-dir:uploads}") String dir) {
        this.uploadDir = Path.of(dir).toAbsolutePath();
    }

    // Saves the picture and returns the address to store in the database
    public String save(String folder, MultipartFile file) throws IOException {
        byte[] bytes = file.getBytes();
        String name = UUID.randomUUID() + "." + extensionOf(bytes);

        Path target = Files.createDirectories(uploadDir.resolve(folder));
        Files.write(target.resolve(name), bytes);

        return "/uploads/" + folder + "/" + name;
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