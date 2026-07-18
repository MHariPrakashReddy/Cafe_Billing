package com.cafe.controller;


import org.springframework.web.bind.annotation.*;

import com.cafe.dto.ReportResponse;
import com.cafe.service.ReportService;



@RestController
@RequestMapping("/report")
@CrossOrigin(origins = "*")
public class ReportController {


    private final ReportService service;



    public ReportController(ReportService service) {

        this.service = service;

    }



    @GetMapping("/today")
    public ReportResponse todayReport() {


        return service.todayReport();

    }


}