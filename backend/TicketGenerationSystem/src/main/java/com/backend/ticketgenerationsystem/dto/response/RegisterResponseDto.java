package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RegisterResponseDto {
    private Long userId;
    private String email;
    private String username;
    private String message;
}
