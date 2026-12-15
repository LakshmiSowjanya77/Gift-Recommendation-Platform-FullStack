package com.giftrecommendation.giftservice.dto;

import com.giftrecommendation.giftservice.enums.Gender;
import com.giftrecommendation.giftservice.enums.Occasion;
import com.giftrecommendation.giftservice.enums.Status;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Builder
public class GiftResponse {

    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private Long categoryId;
    private String categoryName;
    private Occasion occasion;
    private Gender gender;
    private Integer minAge;
    private Integer maxAge;
    private Status status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}