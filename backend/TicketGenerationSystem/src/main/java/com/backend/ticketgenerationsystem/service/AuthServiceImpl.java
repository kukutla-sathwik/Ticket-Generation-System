package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.LoginRequestDto;
import com.backend.ticketgenerationsystem.dto.request.RegisterRequestDto;
import com.backend.ticketgenerationsystem.dto.response.LoginResponseDto;
import com.backend.ticketgenerationsystem.dto.response.RegisterResponseDto;
import com.backend.ticketgenerationsystem.entity.*;
import com.backend.ticketgenerationsystem.exception.BadRequestException;
import com.backend.ticketgenerationsystem.exception.ForbiddenException;
import com.backend.ticketgenerationsystem.exception.UnauthorizedException;
import com.backend.ticketgenerationsystem.mapper.UserMapper;
import com.backend.ticketgenerationsystem.repository.AuthLogRepository;
import com.backend.ticketgenerationsystem.repository.UserRepository;
import com.backend.ticketgenerationsystem.security.JwtService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final AuthLogRepository authLogRepository;
    private final UserMapper userMapper;

    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final HttpServletRequest httpServletRequest;


    private static final String DEFAULT_DP_URL = "https://via.placeholder.com/150";

    @Override
    public RegisterResponseDto register(RegisterRequestDto request) {

        if (userRepository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new BadRequestException("Email already exists");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new BadRequestException("Username already exists");
        }

        User user = userMapper.toUser(request);


        user.setPasswordHash(passwordEncoder.encode(request.getPassword()) );


        user.setRole(UserRole.EMPLOYEE);


        user.setAccountStatus(AccountStatus.PENDING);


        UserProfile profile = UserProfile.builder()
                .firstName("")
                .lastName("")
                .phoneNumber("")
                .displayPictureUrl(DEFAULT_DP_URL)
                .bio(null)
                .build();


        user.setProfile(profile);


        User saved = userRepository.save(user);

        return RegisterResponseDto.builder()
                .userId(saved.getUserId())
                .email(saved.getEmail())
                .username(saved.getUsername())
                .message("Registration successful. Waiting for Admin approval.")
                .build();
    }

    @Override
    public LoginResponseDto login(LoginRequestDto request) {

        try {

            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );


            User user = userRepository.findByEmailIgnoreCase(request.getEmail())
                    .orElseThrow(() -> new UnauthorizedException("Invalid credentials"));


            if (user.getAccountStatus() == AccountStatus.PENDING) {
                throw new ForbiddenException("Waiting for admin approval");
            }
            if (user.getAccountStatus() == AccountStatus.DECLINED) {
                throw new ForbiddenException("Your registration was declined");
            }
            if (user.getAccountStatus() == AccountStatus.DISABLED) {
                throw new ForbiddenException("Your account is disabled");
            }


            String token = jwtService.generateToken(user);

            return LoginResponseDto.builder()
                    .token(token)
                    .tokenType("Bearer")
                    .userId(user.getUserId())
                    .email(user.getEmail())
                    .username(user.getUsername())
                    .role(user.getRole().name())
                    .build();

        } catch (BadCredentialsException ex) {


            authLogRepository.save(AuthLog.builder()
                    .emailUsed(request.getEmail())
                    .failureReason("Invalid credentials")
                    .ipAddress(getClientIp(httpServletRequest))
                    .build());

            throw new UnauthorizedException("Invalid email or password");
        }
    }

    private String getClientIp(HttpServletRequest request) {
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded != null && !forwarded.isBlank()) {
            return forwarded.split(",")[0];
        }
        return request.getRemoteAddr();
    }
}
