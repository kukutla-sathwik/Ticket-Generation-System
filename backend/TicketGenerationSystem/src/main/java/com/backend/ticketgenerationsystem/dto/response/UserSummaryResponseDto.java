package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UserSummaryResponseDto {

    private Long userId;
    private String username;
    private String email;

    private String role;
    private String accountStatus;

    private LocalDateTime createdAt;
}
