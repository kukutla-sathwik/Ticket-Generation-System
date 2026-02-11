package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.response.AssignableUserResponseDto;

import java.util.List;

public interface UserService {
    List<AssignableUserResponseDto> getAssignableUsers();

}
