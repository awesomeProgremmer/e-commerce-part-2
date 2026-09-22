package com.commerce.auth.security.service;

import com.commerce.auth.entity.User;
import com.commerce.auth.repository.AuthRepository;
import com.commerce.auth.security.model.CustomUserDetails;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    AuthRepository repository;
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

          User user = repository.findByEmail(email).orElseThrow(() -> new UsernameNotFoundException("User with this emil do not exist"));
        return new CustomUserDetails(user);
    }
}
