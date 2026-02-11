package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.TicketComment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketCommentRepository extends JpaRepository<TicketComment, Long> {

    List<TicketComment> findAllByTicket_TicketIdOrderByCreatedAtDesc(Long ticketId);
}
