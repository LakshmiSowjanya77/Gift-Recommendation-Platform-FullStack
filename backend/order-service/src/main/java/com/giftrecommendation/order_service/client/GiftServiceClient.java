package com.giftrecommendation.order_service.client;

import com.giftrecommendation.order_service.dto.ApiResponse;
import com.giftrecommendation.order_service.dto.GiftResponseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "gift-service", url = "http://localhost:8081")
public interface GiftServiceClient {

    @GetMapping("/api/gifts/{id}")
    ApiResponse<GiftResponseDto> getGiftById(@PathVariable("id") Long id);
}