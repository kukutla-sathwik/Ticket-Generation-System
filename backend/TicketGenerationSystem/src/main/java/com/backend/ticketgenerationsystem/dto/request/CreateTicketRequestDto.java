package com.backend.ticketgenerationsystem.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateTicketRequestDto {

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Label is required")
    private Integer labelId;

    @NotNull(message = "Assigned user is required")
    private Long assignedToId;


    private List<String> attachmentUrls;
}
