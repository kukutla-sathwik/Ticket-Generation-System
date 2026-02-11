package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponseDto {
    private String token;
    private String tokenType;
    private Long userId;
    private String email;
    private String username;
    private String role;
}
