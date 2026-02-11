package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.TicketActivityLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketActivityLogRepository extends JpaRepository<TicketActivityLog, Long> {

    List<TicketActivityLog> findByTicket_TicketIdOrderByCreatedAtAsc(Long ticketId);

    List<TicketActivityLog> findByTicket_TicketIdOrderByCreatedAtDesc(Long ticketId);
}
