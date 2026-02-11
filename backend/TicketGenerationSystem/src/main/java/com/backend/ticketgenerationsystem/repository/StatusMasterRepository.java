package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.StatusMaster;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StatusMasterRepository extends JpaRepository<StatusMaster, Integer> {
    List<StatusMaster> findAllByOrderByDisplayOrderAsc();
    Optional<StatusMaster> findByStatusCodeIgnoreCase(String statusCode);
}
