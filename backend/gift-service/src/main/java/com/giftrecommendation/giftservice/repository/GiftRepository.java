package com.giftrecommendation.giftservice.repository;

import com.giftrecommendation.giftservice.entity.Gift;
import com.giftrecommendation.giftservice.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GiftRepository extends JpaRepository<Gift, Long> {

    List<Gift> findByStatus(Status status);

    List<Gift> findByCategoryIdAndStatus(Long categoryId, Status status);
}