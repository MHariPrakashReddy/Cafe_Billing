package com.cafe.controller;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.cafe.dto.OrderRequest;
import com.cafe.entity.Order;
import com.cafe.service.OrderService;

@RestController
@RequestMapping("/order")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService service;

    public OrderController(OrderService service) {

        this.service = service;

    }

    /**
     * Create Order
     *
     * Accessible by ADMIN and CASHIER.
     * @throws Exception 
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @PostMapping("/create")
    public Order createOrder(
            @RequestBody OrderRequest request
    ) throws Exception {

        return service.createOrder(request);

    }
    /**
     * Get All Orders
     *
     * Accessible by ADMIN and CASHIER.
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/all")
    public List<Order> getAllOrders() {

        return service.getAllOrders();

    }

    /**
     * Get Order By Id
     *
     * Accessible by ADMIN and CASHIER.
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @GetMapping("/{id}")
    public Order getOrderById(@PathVariable Long id) {

        return service.getOrderById(id);

    }

    /**
     * Delete Order
     *
     * Accessible by ADMIN and CASHIER.
     */
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    @DeleteMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Long id) {

        return service.deleteOrder(id);

    }

}