package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.request.LoginRequestDto;
import com.backend.ticketgenerationsystem.dto.request.RegisterRequestDto;
import com.backend.ticketgenerationsystem.dto.response.LoginResponseDto;
import com.backend.ticketgenerationsystem.dto.response.RegisterResponseDto;
import com.backend.ticketgenerationsystem.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponseDto> register(@Valid @RequestBody RegisterRequestDto request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(@Valid @RequestBody LoginRequestDto request) {
        return ResponseEntity.ok(authService.login(request));
    }

}
