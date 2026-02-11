package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.response.MasterOptionResponseDto;
import com.backend.ticketgenerationsystem.entity.LabelMaster;
import com.backend.ticketgenerationsystem.entity.StatusMaster;
import com.backend.ticketgenerationsystem.repository.LabelMasterRepository;
import com.backend.ticketgenerationsystem.repository.StatusMasterRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MasterServiceImpl implements MasterService {

    private final StatusMasterRepository statusMasterRepository;
    private final LabelMasterRepository labelMasterRepository;

    @Override
    public List<MasterOptionResponseDto> getAllStatuses() {
        List<StatusMaster> statuses = statusMasterRepository.findAllByOrderByDisplayOrderAsc();

        return statuses.stream()
                .map(s -> MasterOptionResponseDto.builder()
                        .id(s.getStatusId())
                        .code(s.getStatusCode())
                        .name(s.getStatusName())
                        .value(s.getIsAdminOnly())
                        .build())
                .toList();
    }

    @Override
    public List<MasterOptionResponseDto> getAllLabels() {
        List<LabelMaster> labels = labelMasterRepository.findAll();

        return labels.stream()
                .map(l -> MasterOptionResponseDto.builder()
                        .id(l.getLabelId())
                        .code(l.getLabelCode())
                        .name(l.getLabelName())
                        .build())
                .toList();
    }
}
