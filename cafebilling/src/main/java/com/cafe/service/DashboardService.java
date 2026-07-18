package com.cafe.service;

import org.springframework.stereotype.Service;

import com.cafe.dto.DashboardResponse;
import com.cafe.entity.Bill;
import com.cafe.repository.BillRepository;
import com.cafe.repository.CategoryRepository;
import com.cafe.repository.MenuItemRepository;
import com.cafe.repository.OrderRepository;
import com.cafe.repository.UserRepository;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final MenuItemRepository menuItemRepository;
    private final OrderRepository orderRepository;
    private final BillRepository billRepository;

    public DashboardService(
            UserRepository userRepository,
            CategoryRepository categoryRepository,
            MenuItemRepository menuItemRepository,
            OrderRepository orderRepository,
            BillRepository billRepository) {

        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.menuItemRepository = menuItemRepository;
        this.orderRepository = orderRepository;
        this.billRepository = billRepository;
    }

    public DashboardResponse getDashboard() {

        DashboardResponse response = new DashboardResponse();

        response.setTotalUsers(userRepository.count());
        response.setTotalCategories(categoryRepository.count());
        response.setTotalMenuItems(menuItemRepository.count());
        response.setTotalOrders(orderRepository.count());
        response.setTotalBills(billRepository.count());

        double totalSales = 0;

        for (Bill bill : billRepository.findAll()) {
            totalSales += bill.getGrandTotal();
        }

        response.setTotalSales(totalSales);

        return response;
    }
}