package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.ApproveUserRequestDto;
import com.backend.ticketgenerationsystem.dto.request.ResetUserPasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserDetailsResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserStatusUpdateResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserSummaryResponseDto;

import java.util.List;

public interface AdminUserService {

    List<UserSummaryResponseDto> getAllUsers();

    UserDetailsResponseDto getUserDetails(Long id);
    List<UserSummaryResponseDto> getPendingUsers();

    GenericMessageResponseDto approveUser(Long userId, ApproveUserRequestDto request);

    UserStatusUpdateResponseDto declineUser(Long userId);

    UserStatusUpdateResponseDto removeEmployee(Long userId);

    GenericMessageResponseDto resetUserPassword(Long userId, ResetUserPasswordRequestDto request);

}
