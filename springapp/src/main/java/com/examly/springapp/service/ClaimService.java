package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.hibernate.ResourceClosedException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Claim;
import com.examly.springapp.model.Customer;
import com.examly.springapp.repository.ClaimRepository;

@Service
public class ClaimService {
    @Autowired
    ClaimRepository claimRepository;
    
    public Claim createClaim(Claim claim){
        return claimRepository.save(claim);
    }

    public List<Claim> getAllClaims() {
        return claimRepository.findAll();
    }

    public Claim getClaimById(Long id) {
        return claimRepository.findById(id)
        .orElseThrow(()->new ResourceClosedException("Claim not found with id:"+id));
    }

    public List<Claim> getClaimsByCustomerId(Long customerId) {
        return claimRepository.findByCustomerCustomerId(customerId);
    }
}
