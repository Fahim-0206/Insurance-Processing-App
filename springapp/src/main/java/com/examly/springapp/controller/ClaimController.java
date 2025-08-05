package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Claim;
import com.examly.springapp.service.ClaimService;

@RestController
public class ClaimController {

    @Autowired
    ClaimService claimservice;

    @GetMapping("/api/fetchstring")
    public String fetchString(){
        return("Welcome");
    }
    @PostMapping("/api/customers")
    public Claim createClaim(@RequestBody Claim claim){
        return claimservice.createClaim(claim);
    }
}
