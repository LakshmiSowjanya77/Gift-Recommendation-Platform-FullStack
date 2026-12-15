package com.giftrecommendation.order_service.dto;

import com.giftrecommendation.order_service.enums.OrderStatus;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Builder
public class OrderResponse {
    private Long id;
    private Long userId;
    private Long giftId;
    private String giftName;
    private BigDecimal priceAtPurchase;
    private Integer quantity;
    private String customerName;
    private String phone;
    private String address;
    private OrderStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
