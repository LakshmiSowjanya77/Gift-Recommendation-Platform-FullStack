package com.giftrecommendation.recommendation_service.controller;

import com.giftrecommendation.recommendation_service.dto.ApiResponse;
import com.giftrecommendation.recommendation_service.dto.RecommendationRequest;
import com.giftrecommendation.recommendation_service.dto.RecommendedGiftResponse;
import com.giftrecommendation.recommendation_service.service.RecommendationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<List<RecommendedGiftResponse>>> getRecommendations(
            @Valid @RequestBody RecommendationRequest request) {

        List<RecommendedGiftResponse> recommendations =
                recommendationService.getRecommendations(request);

        return ResponseEntity.ok(
                new ApiResponse<>(true, "Recommendations fetched successfully", recommendations)
        );
    }
}
