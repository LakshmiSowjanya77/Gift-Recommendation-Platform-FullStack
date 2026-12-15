package com.giftrecommendation.order_service.dto;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OrderRequest {

    @NotNull(message = "Gift ID is required")
    private Long giftId;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity = 1;

    @NotBlank(message = "Customer name is required")
    private String customerName;

    @NotBlank(message = "Phone is required")
    @Size(min = 10, max = 15, message = "Phone must be valid")
    private String phone;

    @NotBlank(message = "Address is required")
    private String address;
}