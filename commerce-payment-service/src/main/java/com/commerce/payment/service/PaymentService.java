package com.commerce.order.event;

import org.springframework.stereotype.Service;

package com.commerce.payment.service;

import com.commerce.payment.event.OrderEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
public class PaymentService {

    private static final Logger log = LoggerFactory.getLogger(PaymentService.class);

    public void process(OrderEvent event) {
        boolean approved = event.amount().compareTo(new BigDecimal("50000")) <= 0;
        log.info("Payment {} for order {} (customer {})",
                approved ? "SUCCESS" : "FAILED", event.orderId(), event.customerId());
    }
}