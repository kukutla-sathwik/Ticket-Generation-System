package com.backend.ticketgenerationsystem.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UpdateProfileRequestDto {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 40, message = "Username must be 3 to 40 characters")
    private String username;

    @Size(max = 60, message = "First name max 60 characters")
    private String firstName;

    @Size(max = 60, message = "Last name max 60 characters")
    private String lastName;

    @Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be 10 digits")
    private String phoneNumber;

    @Size(max = 500, message = "Display picture URL too long")
    private String displayPictureUrl;

    @Size(max = 300, message = "Bio max 300 characters")
    private String bio;
}
