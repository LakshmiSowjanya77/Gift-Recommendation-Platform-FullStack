package com.giftrecommendation.giftservice.controller;

import com.giftrecommendation.giftservice.dto.ApiResponse;
import com.giftrecommendation.giftservice.dto.GiftRequest;
import com.giftrecommendation.giftservice.dto.GiftResponse;
import com.giftrecommendation.giftservice.service.GiftService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/gifts")
public class GiftController {

    private final GiftService giftService;

    public GiftController(GiftService giftService) {
        this.giftService = giftService;
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<ApiResponse<GiftResponse>> createGift(
            @RequestPart("gift") @Valid GiftRequest request,
            @RequestPart("image") MultipartFile imageFile) throws IOException {

        GiftResponse response = giftService.createGift(request, imageFile);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "Gift created successfully", response));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<GiftResponse>>> getAllActiveGifts() {
        List<GiftResponse> gifts = giftService.getAllActiveGifts();
        return ResponseEntity.ok(new ApiResponse<>(true, "Active gifts fetched successfully", gifts));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<GiftResponse>> getGiftById(@PathVariable Long id) {
        GiftResponse gift = giftService.getGiftById(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Gift fetched successfully", gift));
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<ApiResponse<List<GiftResponse>>> getGiftsByCategory(@PathVariable Long categoryId) {
        List<GiftResponse> gifts = giftService.getGiftsByCategory(categoryId);
        return ResponseEntity.ok(new ApiResponse<>(true, "Gifts by category fetched successfully", gifts));
    }

    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<ApiResponse<GiftResponse>> updateGift(
            @PathVariable Long id,
            @RequestPart("gift") @Valid GiftRequest request,
            @RequestPart(value = "image", required = false) MultipartFile imageFile) throws IOException {

        GiftResponse response = giftService.updateGift(id, request, imageFile);
        return ResponseEntity.ok(new ApiResponse<>(true, "Gift updated successfully", response));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteGift(@PathVariable Long id) {
        giftService.deleteGift(id);
        return ResponseEntity.ok(new ApiResponse<>(true, "Gift deactivated successfully", null));
    }
}