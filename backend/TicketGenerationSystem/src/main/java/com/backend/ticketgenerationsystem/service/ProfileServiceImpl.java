package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.ChangePasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.request.UpdateProfileRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.ProfileResponseDto;
import com.backend.ticketgenerationsystem.entity.User;
import com.backend.ticketgenerationsystem.entity.UserProfile;
import com.backend.ticketgenerationsystem.exception.BadRequestException;
import com.backend.ticketgenerationsystem.exception.UnauthorizedException;
import com.backend.ticketgenerationsystem.repository.UserProfileRepository;
import com.backend.ticketgenerationsystem.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;
    private final UserProfileRepository userProfileRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public ProfileResponseDto getMyProfile() {

        User user = getCurrentUser();


        UserProfile profile = user.getProfile();
        if (profile == null) {
            throw new BadRequestException("Profile not found for user");
        }

        return toProfileDto(user, profile);
    }

    @Override
    public ProfileResponseDto updateMyProfile(UpdateProfileRequestDto request) {

        User user = getCurrentUser();


        if (!user.getUsername().equalsIgnoreCase(request.getUsername())) {
            if (userRepository.existsByUsername(request.getUsername())) {
                throw new BadRequestException("Username already exists");
            }
        }


        user.setUsername(request.getUsername());


        UserProfile profile = user.getProfile();
        if (profile == null) {
            throw new BadRequestException("Profile not found for user");
        }

        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhoneNumber(request.getPhoneNumber());
        profile.setDisplayPictureUrl(request.getDisplayPictureUrl());
        profile.setBio(request.getBio());


        userRepository.save(user);
        userProfileRepository.save(profile);

        return toProfileDto(user, profile);
    }

    @Override
    public GenericMessageResponseDto changeMyPassword(ChangePasswordRequestDto request) {

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new BadRequestException("New password and confirm password do not match");
        }

        User user = getCurrentUser();


        if (!passwordEncoder.matches(request.getOldPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Old password is incorrect");
        }

        user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        return GenericMessageResponseDto.builder()
                .message("Password updated successfully ")
                .build();
    }



    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UnauthorizedException("Unauthorized / user not found"));
    }

    private ProfileResponseDto toProfileDto(User user, UserProfile profile) {

        return ProfileResponseDto.builder()
                .userId(user.getUserId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole().name())
                .accountStatus(user.getAccountStatus().name())

                .firstName(profile.getFirstName())
                .lastName(profile.getLastName())
                .phoneNumber(profile.getPhoneNumber())
                .displayPictureUrl(profile.getDisplayPictureUrl())
                .bio(profile.getBio())
                .build();
    }
}
