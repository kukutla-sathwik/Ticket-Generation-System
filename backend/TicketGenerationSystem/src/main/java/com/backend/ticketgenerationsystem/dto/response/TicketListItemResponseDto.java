package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketListItemResponseDto {

    private Long ticketId;
    private String title;

    private Integer labelId;
    private String labelName;

    private Integer statusId;
    private String statusName;

    private Long assignedToId;
    private String assignedToUsername;

    private Long createdById;
    private String createdByUsername;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
