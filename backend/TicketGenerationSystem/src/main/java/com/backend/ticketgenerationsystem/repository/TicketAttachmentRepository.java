package com.backend.ticketgenerationsystem.repository;

import com.backend.ticketgenerationsystem.entity.TicketAttachment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketAttachmentRepository extends JpaRepository<TicketAttachment, Long> {


    List<TicketAttachment> findAllByTicket_TicketId(Long ticketId);

}
