package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.request.*;
import com.backend.ticketgenerationsystem.dto.response.*;
import com.backend.ticketgenerationsystem.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TicketController {

    private final TicketService ticketService;

    @GetMapping
    public ResponseEntity<PageResponse<TicketListItemResponseDto>> getTickets(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String statusIds,
            @RequestParam(required = false) String labelIds,
            @RequestParam(required = false) Long assignedToId,
            @RequestParam(required = false) Long createdById,
            @RequestParam(required = false) LocalDate createdFrom,
            @RequestParam(required = false) LocalDate createdTo,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {

        TicketFilterRequest filter = TicketFilterRequest.builder()
                .search(search)
                .statusIds(parseIds(statusIds))
                .labelIds(parseIds(labelIds))
                .assignedToId(assignedToId)
                .createdById(createdById)
                .createdFrom(createdFrom)
                .createdTo(createdTo)
                .sortBy(sortBy)
                .sortDir(sortDir)
                .build();

        return ResponseEntity.ok(ticketService.getTickets(filter, page, size));
    }

    private List<Long> parseIds(String csv) {
        if (csv == null || csv.isBlank()) return null;

        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .map(Long::parseLong)
                .toList();
    }



    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<TicketCreatedResponseDto> createTicket(
            @Valid @RequestBody CreateTicketRequestDto request
    ) {
        TicketCreatedResponseDto response = ticketService.createTicket(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{ticketId}")
    public ResponseEntity<TicketDetailsResponseDto> getTicketDetails(
            @PathVariable Long ticketId
    ) {
        TicketDetailsResponseDto response = ticketService.getTicketDetails(ticketId);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{ticketId}/comments")
    public ResponseEntity<TicketCommentResponseDto> addComment(
            @PathVariable Long ticketId,
            @Valid @RequestBody AddCommentRequestDto request
    ) {
        TicketCommentResponseDto response = ticketService.addComment(ticketId, request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PatchMapping("/{ticketId}/status")
    public ResponseEntity<Void> updateTicketStatus(
            @PathVariable Long ticketId,
            @Valid @RequestBody UpdateStatusRequestDto request
    ) {
        ticketService.updateStatus(ticketId, request);
        return ResponseEntity.ok().build();
    }


    @PutMapping("/{ticketId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<GenericMessageResponseDto> updateTicket(
            @PathVariable Long ticketId,
            @Valid @RequestBody UpdateTicketRequestDto request
    ) {
        return ResponseEntity.ok(ticketService.updateTicket(ticketId, request));
    }

    @DeleteMapping("/{ticketId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<GenericMessageResponseDto> deleteTicket(
            @PathVariable Long ticketId
    ) {
        return ResponseEntity.ok(ticketService.deleteTicket(ticketId));
    }



    @GetMapping("/my")
    public ResponseEntity<PageResponse<TicketListItemResponseDto>> getMyTickets(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long statusId,
            @RequestParam(required = false) Long labelId,
            @RequestParam(required = false) LocalDate createdFrom,
            @RequestParam(required = false) LocalDate createdTo,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        return ResponseEntity.ok(
                ticketService.getMyTickets(search, statusId, labelId, createdFrom, createdTo, page, size)
        );
    }









}
