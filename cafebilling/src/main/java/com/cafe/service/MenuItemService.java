package com.cafe.service;


import java.util.List;

import org.springframework.stereotype.Service;

import com.cafe.dto.MenuItemRequest;
import com.cafe.entity.Category;
import com.cafe.entity.MenuItem;
import com.cafe.repository.CategoryRepository;
import com.cafe.repository.MenuItemRepository;



@Service
public class MenuItemService {


    private final MenuItemRepository repository;

    private final CategoryRepository categoryRepository;



    public MenuItemService(
            MenuItemRepository repository,
            CategoryRepository categoryRepository) {

        this.repository = repository;
        this.categoryRepository = categoryRepository;

    }



    // Add menu item

    public MenuItem addItem(MenuItemRequest request) {


        MenuItem item = new MenuItem();


        item.setItemName(request.getItemName());

        item.setPrice(request.getPrice());
        
        item.setImage(request.getImage());



        Category category =
                categoryRepository.findById(request.getCategoryId())
                .orElse(null);



        item.setCategory(category);



        return repository.save(item);

    }



    // Get all menu items

    public List<MenuItem> getAllItems() {

        return repository.findAll();

    }



    // Get item by id

    public MenuItem getItemById(Long id) {

        return repository.findById(id)
                .orElse(null);

    }




    // Update item

    public MenuItem updateItem(Long id, MenuItemRequest request) {


        MenuItem item =
                repository.findById(id)
                .orElse(null);



        if(item != null) {


            item.setItemName(request.getItemName());

            item.setPrice(request.getPrice());

            item.setImage(request.getImage());


            Category category =
                    categoryRepository.findById(request.getCategoryId())
                    .orElse(null);



            item.setCategory(category);



            return repository.save(item);

        }


        return null;

    }




    // Delete item

    public String deleteItem(Long id) {


        repository.deleteById(id);


        return "Menu item deleted successfully";

    }

 // Search menu items

    public List<MenuItem> searchItems(String name) {


        return repository.findByItemNameContainingIgnoreCase(name);

    }
}