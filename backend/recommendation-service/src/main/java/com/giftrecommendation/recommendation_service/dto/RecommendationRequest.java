package com.giftrecommendation.recommendation_service.dto;

import com.giftrecommendation.recommendation_service.enums.Gender;
import com.giftrecommendation.recommendation_service.enums.Occasion;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class RecommendationRequest {

    @NotNull(message = "Occasion is required")
    private Occasion occasion;

    @NotNull(message = "Age is required")
    @Min(value = 1, message = "Age must be at least 1")
    private Integer age;

    @NotNull(message = "Gender is required")
    private Gender gender;

    @NotNull(message = "Budget is required")
    @Min(value = 1, message = "Budget must be greater than 0")
    private BigDecimal budget;

    @NotEmpty(message = "At least one category is required")
    private List<Long> categoryIds;
}