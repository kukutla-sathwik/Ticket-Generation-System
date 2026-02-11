package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketCreatedResponseDto {
    private Long ticketId;
    private String message;
}
