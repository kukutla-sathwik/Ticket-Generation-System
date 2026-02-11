package com.backend.ticketgenerationsystem.mapper;

import com.backend.ticketgenerationsystem.dto.response.TicketListItemResponseDto;
import com.backend.ticketgenerationsystem.entity.Ticket;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface TicketMapper {

    @Mapping(source = "label.labelId", target = "labelId")
    @Mapping(source = "label.labelName", target = "labelName")

    @Mapping(source = "currentStatus.statusId", target = "statusId")
    @Mapping(source = "currentStatus.statusName", target = "statusName")

    @Mapping(source = "assignedTo.userId", target = "assignedToId")
    @Mapping(source = "assignedTo.username", target = "assignedToUsername")

    @Mapping(source = "createdBy.userId", target = "createdById")
    @Mapping(source = "createdBy.username", target = "createdByUsername")
    TicketListItemResponseDto toListItemDto(Ticket ticket);
}
