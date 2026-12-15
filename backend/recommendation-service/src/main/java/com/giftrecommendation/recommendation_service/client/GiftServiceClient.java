package com.giftrecommendation.recommendation_service.client;

import com.giftrecommendation.recommendation_service.dto.ApiResponse;
import com.giftrecommendation.recommendation_service.dto.GiftFromGiftService;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.List;

@FeignClient(name = "gift-service", url = "http://localhost:8081")
public interface GiftServiceClient {

    @GetMapping("/api/gifts")
    ApiResponse<List<GiftFromGiftService>> getAllActiveGifts();
}