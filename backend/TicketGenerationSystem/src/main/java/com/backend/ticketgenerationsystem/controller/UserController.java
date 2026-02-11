package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.response.AssignableUserResponseDto;
import com.backend.ticketgenerationsystem.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    @GetMapping("/assignable")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AssignableUserResponseDto>> getAssignableUsers() {
        return ResponseEntity.ok(userService.getAssignableUsers());
    }
}
