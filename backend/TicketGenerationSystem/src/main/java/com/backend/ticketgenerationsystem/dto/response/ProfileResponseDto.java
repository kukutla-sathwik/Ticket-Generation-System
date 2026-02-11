package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class ProfileResponseDto {

    private Long userId;
    private String username;
    private String email;

    private String role;
    private String accountStatus;

    private String firstName;
    private String lastName;
    private String phoneNumber;
    private String displayPictureUrl;
    private String bio;
}
