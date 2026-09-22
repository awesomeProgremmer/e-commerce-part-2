package com.commerce.user.controller;


import com.commerce.user.dto.RegisterRequest;
import com.commerce.user.entity.User;
import com.commerce.user.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }


    @PostMapping("/register")
    public ResponseEntity<User>  registerUser(RegisterRequest registerRequest){

           User user = userService.registerUser(registerRequest);
          return ResponseEntity.ok(user);

    }
}
