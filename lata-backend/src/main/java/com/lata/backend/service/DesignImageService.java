package com.lata.backend.service;

import com.lata.backend.entity.Design;
import com.lata.backend.repository.DesignRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;

@Service
@RequiredArgsConstructor
public class DesignImageService {

    private final DesignRepository designs;
    private final ImageStorage storage;

    @Transactional
    public String saveImage(String designCode, MultipartFile file) throws IOException {
        Design design = designs.findByDesignCodeAndActiveTrue(designCode)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Design not found: " + designCode));

        design.changeImage(storage.save("designs", file));
        return design.getImageUrl();
    }
}