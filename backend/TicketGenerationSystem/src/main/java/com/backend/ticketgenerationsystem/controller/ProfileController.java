package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.request.ChangePasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.request.UpdateProfileRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.ProfileResponseDto;
import com.backend.ticketgenerationsystem.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ProfileController {

    private final ProfileService profileService;

    @GetMapping("/me")
    public ResponseEntity<ProfileResponseDto> getMyProfile() {
        return ResponseEntity.ok(profileService.getMyProfile());
    }

    @PutMapping("/me")
    public ResponseEntity<ProfileResponseDto> updateMyProfile(
            @Valid @RequestBody UpdateProfileRequestDto request
    ) {
        return ResponseEntity.ok(profileService.updateMyProfile(request));
    }

    @PatchMapping("/me/password")
    public ResponseEntity<GenericMessageResponseDto> changeMyPassword(
            @Valid @RequestBody ChangePasswordRequestDto request
    ) {
        return ResponseEntity.ok(profileService.changeMyPassword(request));
    }
}
