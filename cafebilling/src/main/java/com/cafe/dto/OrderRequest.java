package com.cafe.dto;


public class OrderRequest {


    private Integer userId;


    private String customerName;


    private String customerEmail;


    private double totalAmount;



    public Integer getUserId() {

        return userId;

    }



    public void setUserId(Integer userId) {

        this.userId = userId;

    }



    public String getCustomerName() {

        return customerName;

    }



    public void setCustomerName(String customerName) {

        this.customerName = customerName;

    }



    public String getCustomerEmail() {

        return customerEmail;

    }



    public void setCustomerEmail(String customerEmail) {

        this.customerEmail = customerEmail;

    }



    public double getTotalAmount() {

        return totalAmount;

    }



    public void setTotalAmount(double totalAmount) {

        this.totalAmount = totalAmount;

    }


}