package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.response.AssignableUserResponseDto;
import com.backend.ticketgenerationsystem.entity.AccountStatus;
import com.backend.ticketgenerationsystem.entity.User;
import com.backend.ticketgenerationsystem.entity.UserRole;
import com.backend.ticketgenerationsystem.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public List<AssignableUserResponseDto> getAssignableUsers() {

        List<User> users = userRepository.findAllByRoleAndAccountStatus(
                UserRole.EMPLOYEE,
                AccountStatus.ACCEPTED
        );

        return users.stream()
                .map(u -> AssignableUserResponseDto.builder()
                        .userId(u.getUserId())
                        .username(u.getUsername())
                        .build())
                .toList();
    }
}
