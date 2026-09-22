package com.commerce.auth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.commerce.auth")
public class CommerceAuthServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(CommerceAuthServiceApplication.class, args);
	}

}
