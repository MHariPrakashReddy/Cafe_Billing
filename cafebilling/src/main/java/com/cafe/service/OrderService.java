package com.cafe.service;


import com.cafe.dto.OrderRequest;
import com.cafe.entity.Bill;
import com.cafe.entity.Order;
import com.cafe.entity.User;
import com.cafe.repository.BillRepository;
import com.cafe.repository.OrderRepository;
import com.cafe.repository.UserRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;


@Service
public class OrderService {


    private final OrderRepository orderRepository;

    private final UserRepository userRepository;

    private final BillRepository billRepository;

    private final PdfService pdfService;

    private final EmailService emailService;



    public OrderService(
            OrderRepository orderRepository,
            UserRepository userRepository,
            BillRepository billRepository,
            PdfService pdfService,
            EmailService emailService
    ) {

        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.billRepository = billRepository;
        this.pdfService = pdfService;
        this.emailService = emailService;

    }



    public Order createOrder(OrderRequest request) throws Exception {


        User user =
                userRepository.findById(request.getUserId())
                .orElseThrow(
                () -> new RuntimeException("User not found")
                );


        Order order = new Order();

        order.setCustomerName(request.getCustomerName());

        order.setCustomerEmail(request.getCustomerEmail());

        order.setTotalAmount(request.getTotalAmount());

        order.setUser(user);


        Order savedOrder =
                orderRepository.save(order);



        Bill bill = new Bill();

        bill.setBillNumber(
                "B" + savedOrder.getId()
        );

        bill.setCustomerName(
                savedOrder.getCustomerName()
        );

        bill.setCustomerEmail(
                savedOrder.getCustomerEmail()
        );

        bill.setSubtotal(
                savedOrder.getTotalAmount()
        );

        bill.setGst(
                savedOrder.getTotalAmount() * 0.18
        );

        bill.setGrandTotal(
                savedOrder.getTotalAmount() * 1.18
        );

        bill.setPaymentMethod("UPI");

        bill.setBillDate(
                LocalDateTime.now()
        );


        Bill savedBill =
                billRepository.save(bill);



        byte[] pdf =
                pdfService.generatePdf(
                        savedBill.getId()
                );


        emailService.sendBillEmail(
                savedBill,
                pdf
        );



        return savedOrder;

    }



    public List<Order> getAllOrders() {

        return orderRepository.findAll();

    }



    public Order getOrderById(Long id) {

        return orderRepository.findById(id)
        .orElseThrow(
        () -> new RuntimeException("Order not found")
        );

    }



    public String deleteOrder(Long id) {

        orderRepository.deleteById(id);

        return "Order deleted successfully";

    }

}