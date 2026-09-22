package com.commerce.user.service;

import com.commerce.user.dto.AuthRequest;
import com.commerce.user.dto.RegisterRequest;

import com.commerce.user.entity.User;
import com.commerce.user.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;

@Service
public class UserService {

    private  final UserRepository userRepository;

    private  final RestTemplate restTemplate;

    private final RestClient restClient;
    private  final BCryptPasswordEncoder encoder= new BCryptPasswordEncoder();

    public UserService(UserRepository userRepository,RestTemplate restTemplate,RestClient restClient){
        this.userRepository = userRepository;
        this.restTemplate = restTemplate;
        this.restClient= restClient;
    }


    public User registerUser(RegisterRequest ruser) {

        // 1. Check whether email already exists
        if (userRepository.existsByEmail(ruser.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        // 2. Create Auth request
        AuthRequest authRequest = new AuthRequest();

        authRequest.setEmail(ruser.getEmail());
        authRequest.setPassword(ruser.getPassword());

        // 3. Send email + password to Auth Service
        restClient
                .post()
                .uri("http://localhost:8081/user/save")
                .body(authRequest)
                .retrieve()
                .toBodilessEntity();

        // 4. Create User entity
        User user = new User();

        user.setName(ruser.getName());
        user.setEmail(ruser.getEmail());
        user.setCreatedAt(LocalDateTime.now());

        // 5. Save only name + email in User DB
        return userRepository.save(user);
    }
}

