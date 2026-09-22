package com.commerce.auth.controller;


import com.commerce.auth.entity.User;
import com.commerce.auth.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private  final AuthService authService;

   public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("/user/save")

      ResponseEntity<User> saveAuthData(@RequestBody  User user){

       User saveUser = authService.saveUser(user);
            return ResponseEntity.ok(saveUser);

       }

}
