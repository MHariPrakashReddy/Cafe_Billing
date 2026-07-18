package com.cafe.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.cafe.entity.OrderItem;


public interface OrderItemRepository 
        extends JpaRepository<OrderItem, Long> {


}