package com.cafe.dto;


public class MenuItemRequest {


    private String itemName;


    private double price;


    private Long categoryId;
    
    
    
    private String image;

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }



    public MenuItemRequest() {

    }



    public String getItemName() {

        return itemName;

    }



    public void setItemName(String itemName) {

        this.itemName = itemName;

    }



    public double getPrice() {

        return price;

    }



    public void setPrice(double price) {

        this.price = price;

    }



    public Long getCategoryId() {

        return categoryId;

    }



    public void setCategoryId(Long categoryId) {

        this.categoryId = categoryId;

    }

}