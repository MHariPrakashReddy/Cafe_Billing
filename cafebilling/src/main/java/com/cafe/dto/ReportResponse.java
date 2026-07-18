package com.cafe.dto;


public class ReportResponse {


    private String date;


    private long totalOrders;


    private long totalBills;


    private double totalSales;



    public ReportResponse() {

    }



    public ReportResponse(
            String date,
            long totalOrders,
            long totalBills,
            double totalSales) {

        this.date = date;
        this.totalOrders = totalOrders;
        this.totalBills = totalBills;
        this.totalSales = totalSales;

    }



    public String getDate() {

        return date;

    }



    public void setDate(String date) {

        this.date = date;

    }



    public long getTotalOrders() {

        return totalOrders;

    }



    public void setTotalOrders(long totalOrders) {

        this.totalOrders = totalOrders;

    }



    public long getTotalBills() {

        return totalBills;

    }



    public void setTotalBills(long totalBills) {

        this.totalBills = totalBills;

    }



    public double getTotalSales() {

        return totalSales;

    }



    public void setTotalSales(double totalSales) {

        this.totalSales = totalSales;

    }

}