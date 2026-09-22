package com.commerce.auth.service;

import com.commerce.auth.entity.User;
import com.commerce.auth.repository.AuthRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

  private  final  AuthRepository repository;
  private final BCryptPasswordEncoder encoder;


    public AuthService(AuthRepository repository, BCryptPasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

   public User saveUser(User user){
        User persistUser = new User();
          persistUser.setEmail(user.getEmail());
          persistUser.setPassword(
                 this.encoder.encode(user.getPassword())
          );

        return repository.save(persistUser);
    }
}
