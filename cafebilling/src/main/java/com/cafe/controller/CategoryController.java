package com.cafe.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.cafe.entity.Category;
import com.cafe.service.CategoryService;

@RestController
@RequestMapping("/category")
@CrossOrigin(origins = "*")
public class CategoryController {

    private final CategoryService service;

    public CategoryController(CategoryService service) {

        this.service = service;

    }

    /**
     * Add Category
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/add")
    public Category addCategory(
            @RequestBody Category category) {

        return service.saveCategory(category);

    }

    /**
     * Get All Categories
     *
     * ADMIN & CASHIER
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/all")
    public List<Category> getAllCategories() {

        return service.getAllCategories();

    }

    /**
     * Get Category By Id
     *
     * ADMIN & CASHIER
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/{id}")
    public Category getCategoryById(@PathVariable Long id) {

        return service.getCategoryById(id);

    }

    /**
     * Update Category
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/update/{id}")
    public Category updateCategory(
            @PathVariable Long id,
            @RequestBody Category category) {

        return service.updateCategory(id, category);

    }

    /**
     * Delete Category
     *
     * ADMIN Only
     */
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/delete/{id}")
    public String deleteCategory(
            @PathVariable Long id) {

        service.deleteCategory(id);

        return "Category deleted successfully";

    }

}