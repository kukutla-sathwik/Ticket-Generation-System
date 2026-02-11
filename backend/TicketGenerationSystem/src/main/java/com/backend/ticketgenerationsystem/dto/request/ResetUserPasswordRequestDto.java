package com.backend.ticketgenerationsystem.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class ResetUserPasswordRequestDto {

    @NotBlank(message = "New password is required")
    @Size(min = 6, max = 30, message = "Password must be 6 to 30 characters")
    private String newPassword;

    @NotBlank(message = "Confirm password is required")
    private String confirmPassword;
}
