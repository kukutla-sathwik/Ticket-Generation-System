package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AssignableUserResponseDto {
    private Long userId;
    private String username;
}
