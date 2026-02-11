package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.LabelMaster;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabelMasterRepository extends JpaRepository<LabelMaster, Integer> {
}
