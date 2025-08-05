package com.examly.springapp.controller;

import java.net.URI;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Customer;
import com.examly.springapp.service.CustomerService;

import io.swagger.v3.oas.annotations.parameters.RequestBody;
import jakarta.validation.Valid;

@RestController
public class CustomerController {
    CustomerService customerservice;
    @Autowired
    @PostMapping("/api/customers")
    public ResponseEntity<Customer> createCustomer(@Valid @RequestBody Customer customer){
        Customer createdCustomer=customerservice.createCustomer(customer);
        URI location=URI.create("/api/customers/"+createdCustomer.getCustomerId());
        return ResponseEntity.created(location).body(createdCustomer);
    }
    
    @GetMapping("/api/customers")
    public List<Customer> getAllCustomers(){
        return customerservice.getAllCustomers();
    }
    
    @GetMapping("/api/customers/{customerId}")
    public ResponseEntity<Optional<Customer>>erById(@PathVariable Long customerId){
        Optional<Customer> customer=customerservice.getCustomerById(customerId);
        return ResponseEntity.ok(customer);
    }
}
