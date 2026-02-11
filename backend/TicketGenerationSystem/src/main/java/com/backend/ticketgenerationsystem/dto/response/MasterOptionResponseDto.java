package com.backend.ticketgenerationsystem.dto.response;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MasterOptionResponseDto {

    private Integer id;
    private String code;
    private String name;
    private boolean value;
}
