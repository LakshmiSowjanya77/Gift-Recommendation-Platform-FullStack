package com.giftrecommendation.recommendation_service.service;

import com.giftrecommendation.recommendation_service.client.GiftServiceClient;
import com.giftrecommendation.recommendation_service.dto.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RecommendationService {

    private final GiftServiceClient giftServiceClient;

    public RecommendationService(GiftServiceClient giftServiceClient) {
        this.giftServiceClient = giftServiceClient;
    }

    public List<RecommendedGiftResponse> getRecommendations(RecommendationRequest request) {

        // 1. Call Gift Service
        ApiResponse<List<GiftFromGiftService>> response = giftServiceClient.getAllActiveGifts();

        if (response == null || response.getData() == null) {
            return new ArrayList<>();
        }

        List<GiftFromGiftService> allGifts = response.getData();

        // 2. Strict filter: Only gifts that match the requested occasion
        List<GiftFromGiftService> matchedGifts = allGifts.stream()
                .filter(gift -> gift.getOccasion() != null &&
                        gift.getOccasion().equalsIgnoreCase(request.getOccasion().name()))
                .collect(Collectors.toList());

        // 3. Calculate score only for occasion-matched gifts
        return matchedGifts.stream()
                .map(gift -> {
                    int score = 0;
                    List<String> reasons = new ArrayList<>();

                    // Category match
                    if (request.getCategoryIds() != null &&
                            gift.getCategoryId() != null &&
                            request.getCategoryIds().contains(gift.getCategoryId())) {
                        score += 40;
                        reasons.add("Matches selected category");
                    }

                    // Gender match
                    if (gift.getGender() != null &&
                            (gift.getGender().equalsIgnoreCase("UNISEX") ||
                                    gift.getGender().equalsIgnoreCase(request.getGender().name()))) {
                        score += 25;
                        reasons.add("Matches gender preference");
                    }

                    // Age match
                    if (gift.getMinAge() != null && gift.getMaxAge() != null &&
                            request.getAge() >= gift.getMinAge() &&
                            request.getAge() <= gift.getMaxAge()) {
                        score += 20;
                        reasons.add("Suitable for the age");
                    }

                    // Budget match
                    if (gift.getPrice() != null &&
                            gift.getPrice().compareTo(request.getBudget()) <= 0) {
                        score += 15;
                        reasons.add("Within your budget");
                    }

                    return RecommendedGiftResponse.builder()
                            .id(gift.getId())
                            .name(gift.getName())
                            .description(gift.getDescription())
                            .price(gift.getPrice())
                            .imageUrl(gift.getImageUrl())
                            .categoryName(gift.getCategoryName())
                            .occasion(gift.getOccasion())
                            .gender(gift.getGender())
                            .minAge(gift.getMinAge())
                            .maxAge(gift.getMaxAge())
                            .score(score)
                            .reason(String.join(", ", reasons))
                            .build();
                })
                .filter(gift -> gift.getScore() > 0)
                .sorted(Comparator.comparingInt(RecommendedGiftResponse::getScore).reversed())
                .collect(Collectors.toList());
    }
}