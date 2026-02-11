package com.backend.ticketgenerationsystem.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;

@AllArgsConstructor
@Builder
public class UserDetailsResponseDto {
    private ProfileResponseDto profile;
    private TicketListItemResponseDto tickets;


}
