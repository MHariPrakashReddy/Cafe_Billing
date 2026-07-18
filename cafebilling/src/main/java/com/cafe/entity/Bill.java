package com.cafe.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;


@Entity
public class Bill {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String billNumber;


    private String customerName;


    private String customerEmail;


    private double subtotal;


    private double gst;


    private double grandTotal;


    private String paymentMethod;


    private LocalDateTime billDate;



    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;



    public Bill() {

    }



    public Long getId() {
        return id;
    }


    public void setId(Long id) {
        this.id = id;
    }



    public String getBillNumber() {
        return billNumber;
    }


    public void setBillNumber(String billNumber) {
        this.billNumber = billNumber;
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



    public double getSubtotal() {
        return subtotal;
    }


    public void setSubtotal(double subtotal) {
        this.subtotal = subtotal;
    }



    public double getGst() {
        return gst;
    }


    public void setGst(double gst) {
        this.gst = gst;
    }



    public double getGrandTotal() {
        return grandTotal;
    }


    public void setGrandTotal(double grandTotal) {
        this.grandTotal = grandTotal;
    }



    public String getPaymentMethod() {
        return paymentMethod;
    }


    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }



    public LocalDateTime getBillDate() {
        return billDate;
    }


    public void setBillDate(LocalDateTime billDate) {
        this.billDate = billDate;
    }



    public User getUser() {
        return user;
    }


    public void setUser(User user) {
        this.user = user;
    }

}