package com.commerce.payment.controller;



import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PaymentTestController {

    @GetMapping("/api/payments/test")
    public String testPayment() {
        return "Payment Service is healthy!";
    }
}
