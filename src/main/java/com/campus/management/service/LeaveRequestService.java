package com.campus.management.service;

import com.campus.management.dto.LeaveRequestDto;
import com.campus.management.dto.LeaveResponseDto;
import com.campus.management.entity.LeaveRequest;
import com.campus.management.entity.LeaveStatus;
import com.campus.management.entity.Teacher;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.LeaveRequestRepository;
import com.campus.management.repository.TeacherRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final TeacherRepository teacherRepository;


    public LeaveRequestService(
            LeaveRequestRepository leaveRequestRepository,
            TeacherRepository teacherRepository) {

        this.leaveRequestRepository = leaveRequestRepository;
        this.teacherRepository = teacherRepository;
    }


    // ================= APPLY FOR LEAVE =================
    // The teacher is resolved from the logged-in user's email (JWT subject).
    // request.getTeacherId() is ignored.

    public LeaveResponseDto applyForLeave(
            LeaveRequestDto request,
            String authenticatedEmail) {

        if (authenticatedEmail == null || authenticatedEmail.trim().isEmpty()) {
            throw new ResourceNotFoundException(
                    "Authenticated user not found"
            );
        }


        // Resolve teacher from logged-in user's email
        Teacher teacher = teacherRepository
                .findByEmailIgnoreCase(authenticatedEmail.trim())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Teacher profile not found for logged-in user: "
                                        + authenticatedEmail
                        )
                );


        // Validate dates
        if (request.getToDate()
                .isBefore(request.getFromDate())) {

            throw new IllegalArgumentException(
                    "To date cannot be before from date"
            );
        }


        // Create leave request
        LeaveRequest leaveRequest =
                new LeaveRequest();

        leaveRequest.setTeacher(teacher);

        leaveRequest.setLeaveType(
                request.getLeaveType()
        );

        leaveRequest.setFromDate(
                request.getFromDate()
        );

        leaveRequest.setToDate(
                request.getToDate()
        );

        leaveRequest.setReason(
                request.getReason()
        );


        // New leave requests are always pending
        leaveRequest.setStatus(
                LeaveStatus.PENDING
        );


        LeaveRequest savedLeave =
                leaveRequestRepository.save(
                        leaveRequest
                );


        return mapToResponse(savedLeave);
    }


    // ================= GET TEACHER LEAVE HISTORY =================

    public List<LeaveResponseDto>
    getTeacherLeaveHistory(Long teacherId) {

        // Check teacher exists
        teacherRepository.findById(teacherId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Teacher not found"
                        )
                );


        return leaveRequestRepository
                .findByTeacher_Id(teacherId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= GET ALL LEAVE REQUESTS =================

    public List<LeaveResponseDto> getAllLeaveRequests() {

        return leaveRequestRepository
                .findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= HELPER METHOD =================

    private LeaveResponseDto mapToResponse(
            LeaveRequest leaveRequest) {

        LeaveResponseDto response =
                new LeaveResponseDto();

        response.setId(
                leaveRequest.getId()
        );

        response.setTeacherId(
                leaveRequest.getTeacher().getId()
        );

        response.setTeacherName(
                leaveRequest.getTeacher().getFirstName()
                        + " "
                        + leaveRequest.getTeacher().getLastName()
        );

        response.setLeaveType(
                leaveRequest.getLeaveType()
        );

        response.setFromDate(
                leaveRequest.getFromDate()
        );

        response.setToDate(
                leaveRequest.getToDate()
        );

        response.setReason(
                leaveRequest.getReason()
        );

        response.setStatus(
                leaveRequest.getStatus().name()
        );

        return response;
    }
}