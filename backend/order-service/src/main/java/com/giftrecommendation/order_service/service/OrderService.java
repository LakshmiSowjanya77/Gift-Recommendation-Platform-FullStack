package com.giftrecommendation.order_service.service;

import com.giftrecommendation.order_service.dto.GiftResponseDto;
import com.giftrecommendation.order_service.dto.OrderRequest;
import com.giftrecommendation.order_service.dto.OrderResponse;
import com.giftrecommendation.order_service.entity.Order;
import com.giftrecommendation.order_service.enums.OrderStatus;
import com.giftrecommendation.order_service.exception.OrderNotFoundException;
import com.giftrecommendation.order_service.exception.UnauthorizedAccessException;
import com.giftrecommendation.order_service.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.giftrecommendation.order_service.client.GiftServiceClient;
import com.giftrecommendation.order_service.dto.ApiResponse;
import com.giftrecommendation.order_service.exception.UnauthorizedAccessException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final GiftServiceClient giftServiceClient;

    public OrderService(OrderRepository orderRepository, GiftServiceClient giftServiceClient) {
        this.orderRepository = orderRepository;
        this.giftServiceClient = giftServiceClient;
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request, Long userId) {

        // 1. Call Gift Service to get gift details
        ApiResponse<GiftResponseDto> giftResponse = giftServiceClient.getGiftById(request.getGiftId());

        if (giftResponse == null || giftResponse.getData() == null) {
            throw new OrderNotFoundException("Gift not found with id: " + request.getGiftId());
        }

        GiftResponseDto gift = giftResponse.getData();

        // 2. Create Order
        Order order = new Order();
        order.setUserId(userId);                          // ← from JWT
        order.setGiftId(gift.getId());
        order.setGiftName(gift.getName());
        order.setPriceAtPurchase(gift.getPrice());
        order.setQuantity(request.getQuantity());
        order.setCustomerName(request.getCustomerName());
        order.setPhone(request.getPhone());
        order.setAddress(request.getAddress());
        order.setStatus(OrderStatus.PENDING);

        Order saved = orderRepository.save(order);
        return mapToResponse(saved);
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long id, Long currentUserId, String role) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new OrderNotFoundException("Order not found with id: " + id));

        // Only owner or ADMIN can view
        if (!order.getUserId().equals(currentUserId) && !"ADMIN".equals(role)) {
            throw new UnauthorizedAccessException("You are not allowed to view this order");
        }

        return mapToResponse(order);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> getOrdersByUserId(Long userId) {
        return orderRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public OrderResponse updateStatus(Long id, OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() ->new OrderNotFoundException("Order not found with id: " + id));
        order.setStatus(status);
        return mapToResponse(orderRepository.save(order));
    }

    private OrderResponse mapToResponse(Order order) {
        return OrderResponse.builder()
                .id(order.getId())
                .userId(order.getUserId())
                .giftId(order.getGiftId())
                .giftName(order.getGiftName())
                .priceAtPurchase(order.getPriceAtPurchase())
                .quantity(order.getQuantity())
                .customerName(order.getCustomerName())
                .phone(order.getPhone())
                .address(order.getAddress())
                .status(order.getStatus())
                .createdAt(order.getCreatedAt())
                .updatedAt(order.getUpdatedAt())
                .build();
    }
}