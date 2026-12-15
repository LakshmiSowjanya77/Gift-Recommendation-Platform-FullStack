package com.giftrecommendation.order_service.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class GiftResponseDto {
    private Long id;
    private String name;
    private BigDecimal price;
    private String status;
}