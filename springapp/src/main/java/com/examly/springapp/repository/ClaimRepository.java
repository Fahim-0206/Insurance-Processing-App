package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.Claim;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {

}
