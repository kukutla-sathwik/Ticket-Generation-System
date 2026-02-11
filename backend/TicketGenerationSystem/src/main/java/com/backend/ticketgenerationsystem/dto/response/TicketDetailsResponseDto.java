package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class TicketDetailsResponseDto {

    private Long ticketId;
    private String title;
    private String description;

    private Integer labelId;
    private String labelName;

    private Integer statusId;
    private String statusName;
    private String statusCode;

    private Long createdById;
    private String createdByUsername;

    private Long assignedToId;
    private String assignedToUsername;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    private List<TicketAttachmentResponseDto> attachments;
    private List<TicketCommentResponseDto> comments;
    private List<TicketStatusHistoryResponseDto> statusHistory;
}
