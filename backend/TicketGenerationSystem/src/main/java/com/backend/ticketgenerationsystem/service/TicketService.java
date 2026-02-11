package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.*;
import com.backend.ticketgenerationsystem.dto.response.*;

import java.time.LocalDate;

public interface TicketService {

    TicketCreatedResponseDto createTicket(CreateTicketRequestDto request);
    TicketDetailsResponseDto getTicketDetails(Long ticketId);
    TicketCommentResponseDto addComment(Long ticketId, AddCommentRequestDto request);
    void updateStatus(Long ticketId, UpdateStatusRequestDto request);
    GenericMessageResponseDto updateTicket(Long ticketId, UpdateTicketRequestDto request);
    GenericMessageResponseDto deleteTicket(Long ticketId);

    PageResponse<TicketListItemResponseDto> getTickets(TicketFilterRequest filter, int page, int size);
    PageResponse<TicketListItemResponseDto> getMyTickets(String search, Long statusId, Long labelId, LocalDate createdFrom,
                                                         LocalDate createdTo, int page, int size);



}


