package com.backend.ticketgenerationsystem.service;

import com.backend.ticketgenerationsystem.dto.request.ChangePasswordRequestDto;
import com.backend.ticketgenerationsystem.dto.request.UpdateProfileRequestDto;
import com.backend.ticketgenerationsystem.dto.response.GenericMessageResponseDto;
import com.backend.ticketgenerationsystem.dto.response.ProfileResponseDto;

public interface ProfileService {

    ProfileResponseDto getMyProfile();

    ProfileResponseDto updateMyProfile(UpdateProfileRequestDto request);

    GenericMessageResponseDto changeMyPassword(ChangePasswordRequestDto request);
}
