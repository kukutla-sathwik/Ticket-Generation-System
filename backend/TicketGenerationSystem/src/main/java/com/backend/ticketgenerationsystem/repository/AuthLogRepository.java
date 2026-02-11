package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.AuthLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuthLogRepository extends JpaRepository<AuthLog, Long> {

    List<AuthLog> findByEmailUsedOrderByCreatedAtDesc(String emailUsed);
}
