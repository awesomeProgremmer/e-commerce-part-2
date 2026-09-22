package com.commerce.order.config;


import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class KafkaTopicConfig {

    @Bean
    public NewTopic orderCreatedTopic(){
        System.out.println(">>> Creating Kafka topic: order-created");
        return  new NewTopic("order-created",1,(short) 1);
    }
}
