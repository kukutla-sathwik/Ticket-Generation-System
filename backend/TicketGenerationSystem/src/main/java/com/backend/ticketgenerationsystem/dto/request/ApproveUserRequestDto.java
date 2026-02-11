package com.backend.ticketgenerationsystem.dto.request;

import com.backend.ticketgenerationsystem.entity.UserRole;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class ApproveUserRequestDto {

    @NotNull(message = "Role is required")
    private UserRole role;
}
