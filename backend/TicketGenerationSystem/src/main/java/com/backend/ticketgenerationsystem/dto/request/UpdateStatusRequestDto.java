package com.backend.ticketgenerationsystem.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UpdateStatusRequestDto {

    @NotNull(message = "Status is required")
    private Integer statusId;
}
