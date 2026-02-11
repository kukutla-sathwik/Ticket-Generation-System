package com.backend.ticketgenerationsystem.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddCommentRequestDto {

    @NotBlank(message = "Comment content is required")
    private String contentHtml; // ✅ matches entity
}
