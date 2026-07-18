package com.cafe.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cafe.entity.MenuItem;


public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {


    List<MenuItem> findByItemNameContainingIgnoreCase(String itemName);


}