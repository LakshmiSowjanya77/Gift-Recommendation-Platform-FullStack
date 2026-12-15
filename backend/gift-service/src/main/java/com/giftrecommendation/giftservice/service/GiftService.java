package com.giftrecommendation.giftservice.service;

import com.giftrecommendation.giftservice.dto.GiftRequest;
import com.giftrecommendation.giftservice.dto.GiftResponse;
import com.giftrecommendation.giftservice.entity.Category;
import com.giftrecommendation.giftservice.entity.Gift;
import com.giftrecommendation.giftservice.enums.Status;
import com.giftrecommendation.giftservice.exception.CategoryNotFoundException;
import com.giftrecommendation.giftservice.exception.GiftNotFoundException;
import com.giftrecommendation.giftservice.repository.CategoryRepository;
import com.giftrecommendation.giftservice.repository.GiftRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.stream.Collectors;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class GiftService {

    private final GiftRepository giftRepository;
    private final CategoryRepository categoryRepository;
    private final ImageService imageService;

    public GiftService(GiftRepository giftRepository, CategoryRepository categoryRepository,ImageService imageService) {
        this.giftRepository = giftRepository;
        this.categoryRepository = categoryRepository;
        this.imageService = imageService;
    }

    @Transactional
    public GiftResponse createGift(GiftRequest request,MultipartFile imageFile) throws IOException{
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + request.getCategoryId()));
        String imageUrl = imageService.saveImage(imageFile);


        Gift gift = new Gift();
        mapRequestToEntity(request, gift, category);
        gift.setImageUrl(imageUrl);

        Gift savedGift = giftRepository.save(gift);
        return mapToResponse(savedGift);
    }
    @Transactional(readOnly = true)
    public List<GiftResponse> getAllActiveGifts() {
        return giftRepository.findByStatus(Status.ACTIVE)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    @Transactional(readOnly = true)
    public GiftResponse getGiftById(Long id) {
        Gift gift = giftRepository.findById(id)
                .orElseThrow(() -> new GiftNotFoundException("Gift not found with id: " + id));        return mapToResponse(gift);
    }
    @Transactional(readOnly = true)
    public List<GiftResponse> getGiftsByCategory(Long categoryId) {
        return giftRepository.findByCategoryIdAndStatus(categoryId, Status.ACTIVE)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public GiftResponse updateGift(Long id, GiftRequest request, MultipartFile imageFile) throws IOException {
        Gift gift = giftRepository.findById(id)
                .orElseThrow(() -> new GiftNotFoundException("Gift not found with id: " + id));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new CategoryNotFoundException("Category not found with id: " + request.getCategoryId()));

        mapRequestToEntity(request, gift, category);

        // If a new image is provided, save it and update the imageUrl
        if (imageFile != null && !imageFile.isEmpty()) {
            String imageUrl = imageService.saveImage(imageFile);
            gift.setImageUrl(imageUrl);
        }

        Gift updatedGift = giftRepository.save(gift);
        return mapToResponse(updatedGift);
    }

    @Transactional
    public void deleteGift(Long id) {
        Gift gift = giftRepository.findById(id)
                .orElseThrow(() -> new GiftNotFoundException("Gift not found with id: " + id));
        // Soft delete
        gift.setStatus(Status.INACTIVE);
        giftRepository.save(gift);
    }

    // ========== Helper methods ==========

    private void mapRequestToEntity(GiftRequest request, Gift gift, Category category) {
        gift.setName(request.getName());
        gift.setDescription(request.getDescription());
        gift.setPrice(request.getPrice());
        //gift.setImageUrl(request.getImageUrl());
        gift.setCategory(category);
        gift.setOccasion(request.getOccasion());
        gift.setGender(request.getGender());
        gift.setMinAge(request.getMinAge());
        gift.setMaxAge(request.getMaxAge());
        gift.setStatus(request.getStatus() != null ? request.getStatus() : Status.ACTIVE);
    }

    private GiftResponse mapToResponse(Gift gift) {
        return GiftResponse.builder()
                .id(gift.getId())
                .name(gift.getName())
                .description(gift.getDescription())
                .price(gift.getPrice())
                .imageUrl(gift.getImageUrl())
                .categoryId(gift.getCategory().getId())
                .categoryName(gift.getCategory().getName())
                .occasion(gift.getOccasion())
                .gender(gift.getGender())
                .minAge(gift.getMinAge())
                .maxAge(gift.getMaxAge())
                .status(gift.getStatus())
                .createdAt(gift.getCreatedAt())
                .updatedAt(gift.getUpdatedAt())
                .build();
    }
}