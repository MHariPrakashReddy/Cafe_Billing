package com.cafe.entity;


import jakarta.persistence.*;


@Entity
@Table(name = "menu_item")
public class MenuItem {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    private String itemName;


    private double price;
    
    
    private String image;
    



    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;



    public MenuItem() {

    }
    
    
    
    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }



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



    public double getPrice() {

        return price;

    }



    public void setPrice(double price) {

        this.price = price;

    }



    public Category getCategory() {

        return category;

    }



    public void setCategory(Category category) {

        this.category = category;

    }

}