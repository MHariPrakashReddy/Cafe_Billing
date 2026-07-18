package com.cafe.service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

import org.springframework.stereotype.Service;

import com.cafe.entity.Bill;
import com.cafe.repository.BillRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;


@Service
public class PdfService {


    private final BillRepository billRepository;


    public PdfService(BillRepository billRepository) {

        this.billRepository = billRepository;

    }



    public byte[] generatePdf(Long billId) {


        Bill bill = billRepository.findById(billId)
                .orElse(null);


        if (bill == null) {

            return null;

        }


        ByteArrayOutputStream outputStream =
                new ByteArrayOutputStream();



        Document document = new Document();



        PdfWriter.getInstance(
                document,
                outputStream
        );


        document.open();



        Font titleFont = new Font(
                Font.HELVETICA,
                18,
                Font.BOLD
        );


        document.add(
                new Paragraph(
                        "CAFE BILL",
                        titleFont
                )
        );


        document.add(
                new Paragraph(
                        "-----------------------------"
                )
        );


        document.add(
                new Paragraph(
                    "Bill Number : "
                    + bill.getBillNumber()
                )
        );


        document.add(
                new Paragraph(
                    "Customer : "
                    + bill.getCustomerName()
                )
        );


        document.add(
                new Paragraph(
                    "Date : "
                    + bill.getBillDate()
                    .format(
                      DateTimeFormatter.ofPattern(
                        "dd-MM-yyyy HH:mm"
                      )
                    )
                )
        );


        document.add(
                new Paragraph(
                    "Payment Method : "
                    + bill.getPaymentMethod()
                )
        );


        document.add(
                new Paragraph(
                        " "
                )
        );


        document.add(
                new Paragraph(
                    "Subtotal : ₹ "
                    + bill.getSubtotal()
                )
        );


        document.add(
                new Paragraph(
                    "GST (18%) : ₹ "
                    + bill.getGst()
                )
        );


        document.add(
                new Paragraph(
                    "Grand Total : ₹ "
                    + bill.getGrandTotal()
                )
        );


        document.add(
                new Paragraph(
                    " "
                )
        );


        document.add(
                new Paragraph(
                    "Thank You Visit Again!"
                )
        );


        document.close();



        return outputStream.toByteArray();

    }

}