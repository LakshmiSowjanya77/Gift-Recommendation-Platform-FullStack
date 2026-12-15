package com.giftrecommendation.giftservice.dto;

import com.giftrecommendation.giftservice.enums.Gender;
import com.giftrecommendation.giftservice.enums.Occasion;
import com.giftrecommendation.giftservice.enums.Status;
import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class GiftRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 150)
    private String name;

    private String description;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price must be greater than 0")
    private BigDecimal price;

    private String imageUrl;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotNull(message = "Occasion is required")
    private Occasion occasion;

    @NotNull(message = "Gender is required")
    private Gender gender;

    @NotNull(message = "Minimum age is required")
    @Min(value = 0, message = "Minimum age cannot be negative")
    private Integer minAge;

    @NotNull(message = "Maximum age is required")
    @Min(value = 0, message = "Maximum age cannot be negative")
    private Integer maxAge;

    private Status status = Status.ACTIVE;
}