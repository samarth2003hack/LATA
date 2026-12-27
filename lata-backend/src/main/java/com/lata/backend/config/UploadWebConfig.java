package com.lata.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

@Configuration
public class UploadWebConfig implements WebMvcConfigurer {

    private final Path uploadDir;

    public UploadWebConfig(@Value("${app.upload-dir:uploads}") String dir) throws IOException {
        this.uploadDir = Path.of(dir).toAbsolutePath();
        Files.createDirectories(uploadDir.resolve("designs"));
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(uploadDir.toUri().toString());
    }
}
