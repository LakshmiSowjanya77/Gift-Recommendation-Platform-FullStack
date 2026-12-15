package com.giftrecommendation.auth_service.service;


import com.giftrecommendation.auth_service.dto.AuthResponse;
import com.giftrecommendation.auth_service.dto.LoginRequest;
import com.giftrecommendation.auth_service.dto.SignupRequest;
import com.giftrecommendation.auth_service.entity.User;
import com.giftrecommendation.auth_service.enums.Role;
import com.giftrecommendation.auth_service.exception.EmailAlreadyExistsException;
import com.giftrecommendation.auth_service.exception.InvalidCredentialsException;
import com.giftrecommendation.auth_service.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.giftrecommendation.auth_service.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;          // ← add this

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }
    @Transactional(readOnly = true)
    public AuthResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new AuthResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                null,
                "Current user fetched successfully"
        );
    }

    @Transactional
    public AuthResponse signup(SignupRequest request) {

        // 1. Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        // 2. Create new user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // hash the password
        user.setRole(Role.USER);

        // 3. Save to database
        User savedUser = userRepository.save(user);
        //String token = jwtService.generateToken(savedUser.getEmail(), savedUser.getRole().name());
        String token = jwtService.generateToken(savedUser.getId(), savedUser.getEmail(), savedUser.getRole().name());
        // 4. Return response (token will be added later)
        return new AuthResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                token,                          // token – later
                "User registered successfully"
        );
    }

    public AuthResponse login(LoginRequest request) {

        // 1. Find user by email
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
        // 2. Check password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }
       // String token = jwtService.generateToken(user.getEmail(), user.getRole().name());
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        // 3. Return response (token will be added later)
        return new AuthResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                token,                         // token – later
                "Login successful"
        );
    }
}

