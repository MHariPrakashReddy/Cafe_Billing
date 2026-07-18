package com.cafe.service;


import com.cafe.entity.Bill;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;


import jakarta.mail.internet.MimeMessage;
import jakarta.mail.util.ByteArrayDataSource;



@Service
public class EmailService {


    private final JavaMailSender mailSender;



    @Value("${spring.mail.username}")
    private String fromEmail;



    public EmailService(
            JavaMailSender mailSender
    ) {

        this.mailSender = mailSender;

    }



    public void sendBillEmail(
            Bill bill,
            byte[] pdf
    ) throws Exception {



        MimeMessage message =
                mailSender.createMimeMessage();



        MimeMessageHelper helper =
                new MimeMessageHelper(
                        message,
                        true
                );



        helper.setFrom(fromEmail);



        // Customer email from Bill
        helper.setTo(
                bill.getCustomerEmail()
        );



        helper.setSubject(
                "Cafe Bill"
        );



        helper.setText(
                "Hello "
                + bill.getCustomerName()
                + ",\n\nThank you for visiting our cafe."
                + "\nYour bill is attached."
        );



        helper.addAttachment(
                "bill.pdf",
                new ByteArrayDataSource(
                        pdf,
                        "application/pdf"
                )
        );



        mailSender.send(message);

    }


}