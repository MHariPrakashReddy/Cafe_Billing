package com.cafe.service;


import com.cafe.entity.Bill;
import com.cafe.repository.BillRepository;

import java.util.List;

import org.springframework.stereotype.Service;



@Service
public class BillService {


    private final BillRepository billRepository;


    private final PdfService pdfService;


    private final EmailService emailService;



    public BillService(
            BillRepository billRepository,
            PdfService pdfService,
            EmailService emailService
    ){

        this.billRepository = billRepository;
        this.pdfService = pdfService;
        this.emailService = emailService;

    }




    public Bill saveBill(
            Bill bill
    ) throws Exception {



        Bill savedBill =
                billRepository.save(bill);



        byte[] pdf =
                pdfService.generatePdf(
                        savedBill.getId()
                );



        if(savedBill.getCustomerEmail() != null
                && !savedBill.getCustomerEmail().isEmpty()) {



            emailService.sendBillEmail(
                    savedBill,
                    pdf
            );

        }



        return savedBill;

    }
    public List<Bill> getAllBills(){

        return billRepository.findAll();

    }



    public Bill getBillById(Long id){

        return billRepository.findById(id)
                .orElseThrow(
                () -> new RuntimeException("Bill not found")
                );

    }


}