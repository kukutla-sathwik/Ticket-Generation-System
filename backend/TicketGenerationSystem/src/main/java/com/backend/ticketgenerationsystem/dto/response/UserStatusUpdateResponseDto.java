package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UserStatusUpdateResponseDto {
    private Long userId;
    private String message;
}
