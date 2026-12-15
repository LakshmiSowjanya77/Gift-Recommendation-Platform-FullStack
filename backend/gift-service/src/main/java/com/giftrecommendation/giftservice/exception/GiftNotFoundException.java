package com.giftrecommendation.giftservice.exception;

public class GiftNotFoundException extends RuntimeException {
    public GiftNotFoundException(String message) {
        super(message);
    }
}