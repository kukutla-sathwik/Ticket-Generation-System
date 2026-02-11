package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class TicketStatusHistoryResponseDto {

    private Long historyId;

    private Integer fromStatusId;
    private String fromStatusName;

    private Integer toStatusId;
    private String toStatusName;

    private Long changedById;
    private String changedByUsername;

    private LocalDateTime changedAt;
}
