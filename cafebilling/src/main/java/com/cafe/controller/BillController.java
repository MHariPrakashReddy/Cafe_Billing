package com.cafe.controller;


import java.util.List;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import com.cafe.entity.Bill;
import com.cafe.service.BillService;


@RestController
@RequestMapping("/bills")
@CrossOrigin(origins = "*")
public class BillController {


    private final BillService billService;


    public BillController(
            BillService billService
    ){

        this.billService = billService;

    }



    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    public Bill createBill(
            @RequestBody Bill bill
    ) throws Exception {

        return billService.saveBill(bill);

    }



    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    public List<Bill> getAllBills(){

        return billService.getAllBills();

    }


    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','CASHIER')")
    public Bill getBillById(
            @PathVariable Long id
    ){

        return billService.getBillById(id);

    }
    
}