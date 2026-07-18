package com.cafe.service;


import java.time.LocalDate;


import org.springframework.stereotype.Service;


import com.cafe.dto.ReportResponse;
import com.cafe.repository.BillRepository;
import com.cafe.repository.OrderRepository;



@Service
public class ReportService {


    private final OrderRepository orderRepository;

    private final BillRepository billRepository;



    public ReportService(
            OrderRepository orderRepository,
            BillRepository billRepository) {

        this.orderRepository = orderRepository;
        this.billRepository = billRepository;

    }




    public ReportResponse todayReport() {


        long orders =
                orderRepository.count();


        long bills =
                billRepository.count();



        double sales = 0;



        sales = billRepository.findAll()
                .stream()
                .mapToDouble(
                    bill -> bill.getGrandTotal()
                )
                .sum();



        return new ReportResponse(
                LocalDate.now().toString(),
                orders,
                bills,
                sales
        );

    }


}