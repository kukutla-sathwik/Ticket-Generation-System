package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.LoginRequestDto;
import com.backend.ticketgenerationsystem.dto.request.RegisterRequestDto;
import com.backend.ticketgenerationsystem.dto.response.LoginResponseDto;
import com.backend.ticketgenerationsystem.dto.response.RegisterResponseDto;

public interface AuthService {
    RegisterResponseDto register(RegisterRequestDto request);
    LoginResponseDto login(LoginRequestDto request);
}
