package com.giftrecommendation.auth_service.dto;

import com.giftrecommendation.auth_service.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {

    private Long id;
    private String name;
    private String email;
    private Role role;
    private String token;   // we will fill this later with JWT
    private String message;
}