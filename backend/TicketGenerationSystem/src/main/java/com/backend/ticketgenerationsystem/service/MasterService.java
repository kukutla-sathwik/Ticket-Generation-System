package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.response.MasterOptionResponseDto;

import java.util.List;

public interface MasterService {
    List<MasterOptionResponseDto> getAllStatuses();
    List<MasterOptionResponseDto> getAllLabels();
}
