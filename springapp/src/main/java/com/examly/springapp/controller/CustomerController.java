package com.examly.springapp.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Customer;
import com.examly.springapp.service.CustomerService;

import io.swagger.v3.oas.annotations.parameters.RequestBody;

@RestController
public class CustomerController {
    CustomerService customerservice;

    @PostMapping("/api/customers")
    public Customer createCustomer(@RequestBody Customer customer){
        return customerservice.createCustomer(customer);
    }
    
}
