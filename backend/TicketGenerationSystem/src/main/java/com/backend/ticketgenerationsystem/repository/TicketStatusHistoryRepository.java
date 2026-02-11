package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.TicketStatusHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketStatusHistoryRepository extends JpaRepository<TicketStatusHistory, Long> {

    List<TicketStatusHistory> findByTicket_TicketIdOrderByChangedAtAsc(Long ticketId);

    List<TicketStatusHistory> findByTicket_TicketIdOrderByChangedAtDesc(Long ticketId);


    List<TicketStatusHistory> findAllByTicket_TicketIdOrderByChangedAtDesc(Long ticketId);

}
