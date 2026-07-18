package com.cafe.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.cafe.entity.Category;


public interface CategoryRepository 
        extends JpaRepository<Category, Long> {


}