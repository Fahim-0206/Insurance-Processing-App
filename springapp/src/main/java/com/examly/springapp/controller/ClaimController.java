package com.examly.springapp.controller;

import java.net.URI;
import java.nio.file.OpenOption;
import java.util.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Claim;
import com.examly.springapp.model.Customer;
import com.examly.springapp.service.ClaimService;

import jakarta.validation.Valid;

@RestController
public class ClaimController {

    @Autowired
    ClaimService claimService;

    // @GetMapping("/api/fetchstring")
    // public String fetchString(){
    //     return("Welcome");
    // }
    @PostMapping("/api/claims")
    public ResponseEntity<Claim> createClaim(@Valid @RequestBody Claim claim){
        Claim createdClaim=claimService.createClaim(claim);
        URI location=URI.create("/api/customers/"+createdClaim.getId());
        return ResponseEntity.created(location).body(createdClaim);
    }
    @GetMapping("/api/claims")
    public List<Claim> getAllClaims(){
        return claimService.getAllClaims();
    }
    @GetMapping("/api/claims/{id}")
    public ResponseEntity<Claim> getClaimById(@PathVariable Long id){
        Claim claim=claimService.getClaimById(id);
        return ResponseEntity.ok(claim);
    }
    @GetMapping("/api/claims/customer/{customerId}")
    public List<Claim> getClaimsByCustomerId(@PathVariable Long customerId){
        return claimService.getClaimsByCustomerId(customerId);
    }
}
