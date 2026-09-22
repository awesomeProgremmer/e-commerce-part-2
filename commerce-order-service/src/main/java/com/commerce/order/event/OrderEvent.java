package com.commerce.order.event;



public class OrderEvent {

    private Long orderId;
    private String product;
    private Double amount;

    public OrderEvent() {
    }

    public OrderEvent(Long orderId, String product, Double amount) {
        this.orderId = orderId;
        this.product = product;
        this.amount = amount;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public String getProduct() {
        return product;
    }

    public void setProduct(String product) {
        this.product = product;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }
}