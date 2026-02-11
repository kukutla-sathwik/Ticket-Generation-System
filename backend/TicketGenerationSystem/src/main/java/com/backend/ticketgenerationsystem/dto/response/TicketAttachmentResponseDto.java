package com.backend.ticketgenerationsystem.dto.response;

import com.backend.ticketgenerationsystem.entity.AttachmentType;
import lombok.*;

import java.time.LocalDateTime;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class TicketAttachmentResponseDto {

    private Long attachmentId;
    private AttachmentType attachmentType;
    private String attachmentUrl;

    private Long uploadedById;
    private String uploadedByUsername;

    private LocalDateTime uploadedAt;
}
