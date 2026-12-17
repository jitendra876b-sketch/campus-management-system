package com.campus.management.controller;

import com.campus.management.dto.LeaveRequestDto;
import com.campus.management.dto.LeaveResponseDto;
import com.campus.management.service.LeaveRequestService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher/leaves")
@CrossOrigin("*")
public class LeaveRequestController {

    private final LeaveRequestService leaveRequestService;


    public LeaveRequestController(
            LeaveRequestService leaveRequestService) {

        this.leaveRequestService =
                leaveRequestService;
    }


    // ================= APPLY FOR LEAVE =================
    // The teacher is derived from the JWT (Authentication.getName()).
    // No teacherId is trusted from the client.

    @PostMapping
    public ResponseEntity<LeaveResponseDto> applyForLeave(
            @Valid @RequestBody LeaveRequestDto request,
            Authentication authentication) {

        String email = authentication != null
                ? authentication.getName()
                : null;

        return ResponseEntity.ok(
                leaveRequestService.applyForLeave(request, email)
        );
    }


    // ================= TEACHER LEAVE HISTORY =================

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<LeaveResponseDto>>
    getTeacherLeaveHistory(
            @PathVariable Long teacherId) {

        return ResponseEntity.ok(
                leaveRequestService
                        .getTeacherLeaveHistory(teacherId)
        );
    }


    // ================= GET ALL LEAVE REQUESTS =================
    // Useful later for the Admin panel

    @GetMapping
    public ResponseEntity<List<LeaveResponseDto>>
    getAllLeaveRequests() {

        return ResponseEntity.ok(
                leaveRequestService.getAllLeaveRequests()
        );
    }
}