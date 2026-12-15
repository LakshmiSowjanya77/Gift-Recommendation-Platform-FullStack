package com.giftrecommendation.recommendation_service.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class RecommendedGiftResponse {

    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private String categoryName;
    private String occasion;
    private String gender;
    private Integer minAge;
    private Integer maxAge;
    private int score;          // recommendation score
    private String reason;      // short explanation (optional)
}
