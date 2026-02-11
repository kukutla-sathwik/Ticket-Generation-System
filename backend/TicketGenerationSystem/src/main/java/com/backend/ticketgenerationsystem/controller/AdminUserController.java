package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.request.ApproveUserRequestDto;
import com.backend.ticketgenerationsystem.dto.request.ResetUserPasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.request.UpdateTicketRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserDetailsResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserStatusUpdateResponseDto;
import com.backend.ticketgenerationsystem.dto.response.UserSummaryResponseDto;
import com.backend.ticketgenerationsystem.service.AdminUserService;
import com.backend.ticketgenerationsystem.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "*")
public class AdminUserController {

    private final AdminUserService adminUserService;
    private final TicketService ticketService;

    @GetMapping
    public ResponseEntity<List<UserSummaryResponseDto>> getAllUsers() {
        return ResponseEntity.ok(adminUserService.getAllUsers());
    }

    @GetMapping("/pending")
    public ResponseEntity<List<UserSummaryResponseDto>> getPendingUsers() {
        return ResponseEntity.ok(adminUserService.getPendingUsers());
    }

    @PatchMapping("/{userId}/approve")
    public ResponseEntity<GenericMessageResponseDto> approveUser(
            @PathVariable Long userId,
            @Valid @RequestBody ApproveUserRequestDto request
    ) {
        return ResponseEntity.ok(adminUserService.approveUser(userId, request));
    }

    @PatchMapping("/{userId}/decline")
    public ResponseEntity<UserStatusUpdateResponseDto> decline(@PathVariable Long userId) {
        return ResponseEntity.ok(adminUserService.declineUser(userId));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<UserStatusUpdateResponseDto> removeEmployee(@PathVariable Long userId) {
        return ResponseEntity.ok(adminUserService.removeEmployee(userId));

    }

    @PatchMapping("/{userId}/password")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<GenericMessageResponseDto> resetPassword(
            @PathVariable Long userId,
            @Valid @RequestBody ResetUserPasswordRequestDto request
    ) {
        return ResponseEntity.ok(adminUserService.resetUserPassword(userId, request));
    }
    @GetMapping("/getUserDetails/{id}")
    public ResponseEntity<UserDetailsResponseDto> getUserDetails(@PathVariable Long id){


        return
    }



}
