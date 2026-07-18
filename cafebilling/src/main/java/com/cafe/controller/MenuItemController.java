package com.cafe.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.cafe.dto.MenuItemRequest;
import com.cafe.entity.MenuItem;
import com.cafe.service.MenuItemService;

@RestController
@RequestMapping("/menu")
@CrossOrigin(origins = "*")
public class MenuItemController {

    private final MenuItemService service;

    public MenuItemController(MenuItemService service) {

        this.service = service;

    }

    /**
     * Add Menu Item
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/add")
    public MenuItem addItem(
            @RequestBody MenuItemRequest request) {

        return service.addItem(request);

    }

    /**
     * Get All Menu Items
     *
     * ADMIN & CASHIER
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/all")
    public List<MenuItem> getAllItems() {

        return service.getAllItems();

    }

    /**
     * Get Menu Item By Id
     *
     * ADMIN & CASHIER
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/{id}")
    public MenuItem getItemById(@PathVariable Long id) {

        return service.getItemById(id);

    }

    /**
     * Update Menu Item
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/update/{id}")
    public MenuItem updateItem(
            @PathVariable Long id,
            @RequestBody MenuItemRequest request) {

        return service.updateItem(id, request);

    }

    /**
     * Delete Menu Item
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/delete/{id}")
    public String deleteItem(@PathVariable Long id) {

        return service.deleteItem(id);

    }

    /**
     * Search Menu Items
     *
     * ADMIN & CASHIER
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/search")
    public List<MenuItem> searchItems(
            @RequestParam String name) {

        return service.searchItems(name);

    }

}