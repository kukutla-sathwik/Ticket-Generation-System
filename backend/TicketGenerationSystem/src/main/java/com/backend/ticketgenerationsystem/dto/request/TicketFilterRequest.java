package com.backend.ticketgenerationsystem.dto.request;

import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketFilterRequest {

    private String search;

    private List<Long> statusIds;
    private List<Long> labelIds;

    private Long assignedToId;
    private Long createdById;

    private LocalDate createdFrom;
    private LocalDate createdTo;

    private String sortBy;
    private String sortDir;
}
