package com.cafe.entity;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;


@Entity
public class OrderItem {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String itemName;


    private int quantity;


    private double price;



    // Many OrderItems belong to one Order
    @ManyToOne
    @JoinColumn(name = "order_id")
    @JsonIgnore
    private Order order;



    // Default constructor
    public OrderItem() {

    }



    // Getters and Setters

    public Long getId() {

        return id;

    }



    public void setId(Long id) {

        this.id = id;

    }



    public String getItemName() {

        return itemName;

    }



    public void setItemName(String itemName) {

        this.itemName = itemName;

    }



    public int getQuantity() {

        return quantity;

    }



    public void setQuantity(int quantity) {

        this.quantity = quantity;

    }



    public double getPrice() {

        return price;

    }



    public void setPrice(double price) {

        this.price = price;

    }



    public Order getOrder() {

        return order;

    }



    public void setOrder(Order order) {

        this.order = order;

    }

}