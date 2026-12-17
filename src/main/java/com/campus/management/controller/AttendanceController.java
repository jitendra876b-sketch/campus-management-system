package com.campus.management.controller;

import com.campus.management.dto.AttendanceRequest;
import com.campus.management.dto.AttendanceResponse;
import com.campus.management.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/teacher/attendance")
@CrossOrigin("*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    // ================= MARK ATTENDANCE =================

    @PostMapping
    public ResponseEntity<AttendanceResponse> markAttendance(
            @Valid @RequestBody AttendanceRequest request) {

        return ResponseEntity.ok(
                attendanceService.markAttendance(request)
        );
    }


    // ================= GET ALL ATTENDANCE =================

    @GetMapping
    public ResponseEntity<List<AttendanceResponse>> getAllAttendance() {

        return ResponseEntity.ok(
                attendanceService.getAllAttendance()
        );
    }


    // ================= SEARCH BY DATE =================

    @GetMapping("/search")
    public ResponseEntity<List<AttendanceResponse>> searchAttendance(
            @RequestParam LocalDate date) {

        return ResponseEntity.ok(
                attendanceService.searchAttendance(date)
        );
    }


    // ================= FILTER BY STATUS =================

    @GetMapping("/filter/present")
    public ResponseEntity<List<AttendanceResponse>> getAttendanceByPresent(
            @RequestParam Boolean present) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceByPresent(present)
        );
    }


    // ================= FILTER BY DATE AND STATUS =================

    @GetMapping("/filter")
    public ResponseEntity<List<AttendanceResponse>>
    getAttendanceByDateAndPresent(
            @RequestParam LocalDate date,
            @RequestParam Boolean present) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceByDateAndPresent(
                        date,
                        present
                )
        );
    }
}