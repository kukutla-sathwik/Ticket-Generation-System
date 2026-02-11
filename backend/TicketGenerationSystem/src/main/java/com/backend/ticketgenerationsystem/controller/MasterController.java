package com.backend.ticketgenerationsystem.controller;

import com.backend.ticketgenerationsystem.dto.response.MasterOptionResponseDto;
import com.backend.ticketgenerationsystem.service.MasterService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/master")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MasterController {

    private final MasterService masterService;


    @GetMapping("/statuses")
    public ResponseEntity<List<MasterOptionResponseDto>> getAllStatuses() {
        return ResponseEntity.ok(masterService.getAllStatuses());
    }


    @GetMapping("/labels")
    public ResponseEntity<List<MasterOptionResponseDto>> getAllLabels() {
        return ResponseEntity.ok(masterService.getAllLabels());
    }
}
