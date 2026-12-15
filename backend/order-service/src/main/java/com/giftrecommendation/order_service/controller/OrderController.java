package com.giftrecommendation.order_service.controller;

import com.giftrecommendation.order_service.dto.ApiResponse;
import com.giftrecommendation.order_service.dto.OrderRequest;
import com.giftrecommendation.order_service.dto.OrderResponse;
import com.giftrecommendation.order_service.enums.OrderStatus;
import com.giftrecommendation.order_service.security.JwtService;
import com.giftrecommendation.order_service.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final JwtService jwtService;

    public OrderController(OrderService orderService, JwtService jwtService) {
        this.orderService = orderService;
        this.jwtService = jwtService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<OrderResponse>> createOrder(
            @Valid @RequestBody OrderRequest request,
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7); // remove "Bearer "
        Long userId = jwtService.extractUserId(token);

        OrderResponse response = orderService.createOrder(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "Order created successfully", response));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<OrderResponse>> getOrderById(
            @PathVariable Long id,
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7);
        Long currentUserId = jwtService.extractUserId(token);
        String role = jwtService.extractRole(token);

        OrderResponse response = orderService.getOrderById(id, currentUserId, role);
        return ResponseEntity.ok(new ApiResponse<>(true, "Order fetched successfully", response));
    }

    @GetMapping("/user/{userId}")

    public ResponseEntity<ApiResponse<List<OrderResponse>>> getOrdersByUser(
            @PathVariable Long userId,
            @RequestHeader("Authorization") String authHeader) {

        String token = authHeader.substring(7);
        Long currentUserId = jwtService.extractUserId(token);
        String role = jwtService.extractRole(token);

        // Only the owner or ADMIN can view
        if (!currentUserId.equals(userId) && !"ADMIN".equals(role)) {
            throw new RuntimeException("You are not allowed to view these orders");
        }

        List<OrderResponse> response = orderService.getOrdersByUserId(userId);
        return ResponseEntity.ok(new ApiResponse<>(true, "User orders fetched successfully", response));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<OrderResponse>> updateStatus(
            @PathVariable Long id,
            @RequestParam OrderStatus status) {

        // Only ADMIN can reach here (protected by SecurityConfig)
        OrderResponse response = orderService.updateStatus(id, status);
        return ResponseEntity.ok(new ApiResponse<>(true, "Order status updated successfully", response));
    }
}
