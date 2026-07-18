package com.cafe.serviceimpl;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cafe.entity.Category;
import com.cafe.repository.CategoryRepository;
import com.cafe.service.CategoryService;



@Service
public class CategoryServiceImpl implements CategoryService {


    @Autowired
    private CategoryRepository categoryRepository;



    @Override
    public Category saveCategory(Category category) {

        return categoryRepository.save(category);

    }



    @Override
    public List<Category> getAllCategories() {

        return categoryRepository.findAll();

    }



    @Override
    public Category getCategoryById(Long id) {

        return categoryRepository.findById(id)
                .orElse(null);

    }



    @Override
    public Category updateCategory(Long id, Category category) {


        Category existing = categoryRepository.findById(id)
                .orElse(null);


        if(existing != null) {

            existing.setName(category.getName());

            return categoryRepository.save(existing);

        }


        return null;

    }



    @Override
    public void deleteCategory(Long id) {

        categoryRepository.deleteById(id);

    }









}