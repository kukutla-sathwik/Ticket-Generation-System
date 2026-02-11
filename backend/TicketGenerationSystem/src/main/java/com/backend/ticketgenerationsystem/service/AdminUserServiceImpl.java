package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.ApproveUserRequestDto;
import com.backend.ticketgenerationsystem.dto.request.ResetUserPasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserDetailsResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserStatusUpdateResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserSummaryResponseDto;
import com.backend.ticketgenerationsystem.entity.AccountStatus;
import com.backend.ticketgenerationsystem.entity.User;
import com.backend.ticketgenerationsystem.entity.UserRole;
import com.backend.ticketgenerationsystem.exception.BadRequestException;
import com.backend.ticketgenerationsystem.exception.NotFoundException;
import com.backend.ticketgenerationsystem.exception.ForbiddenException;
import com.backend.ticketgenerationsystem.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminUserServiceImpl implements AdminUserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public List<UserSummaryResponseDto> getAllUsers() {
        return userRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toSummary)
                .toList();
    }

    @Override
    public List<UserSummaryResponseDto> getPendingUsers() {
        return userRepository.findAllByAccountStatus(AccountStatus.PENDING)
                .stream()
                .map(this::toSummary)
                .toList();
    }

    @Override
    public GenericMessageResponseDto approveUser(Long userId, ApproveUserRequestDto request) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        user.setAccountStatus(AccountStatus.ACCEPTED);
        user.setRole(request.getRole());

        userRepository.save(user);

        return GenericMessageResponseDto.builder()
                .message("User approved successfully")
                .build();
    }



    @Override
    public UserStatusUpdateResponseDto declineUser(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new BadRequestException("User not found"));

        if (user.getAccountStatus() != AccountStatus.PENDING) {
            throw new BadRequestException("Only PENDING users can be declined");
        }

        user.setAccountStatus(AccountStatus.DECLINED);
        userRepository.save(user);

        return UserStatusUpdateResponseDto.builder()
                .userId(user.getUserId())
                .message("User declined successfully")
                .build();
    }

    @Override
    public UserStatusUpdateResponseDto removeEmployee(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new BadRequestException("User not found"));

        if (user.getRole() != UserRole.EMPLOYEE) {
            throw new ForbiddenException("Only Employees can be removed");
        }

        userRepository.delete(user);

        return UserStatusUpdateResponseDto.builder()
                .userId(userId)
                .message("Employee removed successfully")
                .build();
    }

    private UserSummaryResponseDto toSummary(User user) {
        return UserSummaryResponseDto.builder()
                .userId(user.getUserId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole().name())
                .accountStatus(user.getAccountStatus().name())
                .createdAt(user.getCreatedAt())
                .build();
    }

    @Override
    public GenericMessageResponseDto resetUserPassword(Long userId, ResetUserPasswordRequestDto request) {

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("New password and confirm password do not match");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("User not found"));

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        return GenericMessageResponseDto.builder()
                .message("Password reset successful")
                .build();
    }


    @Override
    public UserDetailsResponseDto getUserDetails(Long id){
        
    }



}
