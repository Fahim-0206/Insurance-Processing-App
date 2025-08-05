package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Claim;
import com.examly.springapp.repository.ClaimRepository;

@Service
public class ClaimService {
    @Autowired
    ClaimRepository claimRepository;
    
    public Claim createClaim(Claim claim){
        return claimRepository.save(claim);
    }
}
