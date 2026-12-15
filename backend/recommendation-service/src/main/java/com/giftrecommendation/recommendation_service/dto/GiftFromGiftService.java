package com.giftrecommendation.recommendation_service.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class GiftFromGiftService {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private Long categoryId;
    private String categoryName;
    private String occasion;
    private String gender;
    private Integer minAge;
    private Integer maxAge;
    private String status;
}
