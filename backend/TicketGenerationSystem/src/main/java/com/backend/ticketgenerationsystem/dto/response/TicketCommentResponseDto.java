package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketCommentResponseDto {

    private Long commentId;
    private String contentHtml;

    private Long authorId;
    private String authorUsername;

    private LocalDateTime createdAt;
}
