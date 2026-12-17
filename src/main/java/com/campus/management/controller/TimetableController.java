package com.campus.management.controller;

import com.campus.management.dto.TimetableGenerateRequest;
import com.campus.management.dto.TimetableRequest;
import com.campus.management.dto.TimetableResponse;
import com.campus.management.service.TimetableService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/timetable")
@CrossOrigin("*")
public class TimetableController {

    private final TimetableService timetableService;

    public TimetableController(
            TimetableService timetableService
    ) {
        this.timetableService = timetableService;
    }

    // Create Timetable Manually
    @PostMapping
    public ResponseEntity<TimetableResponse> createTimetable(
            @Valid @RequestBody TimetableRequest request
    ) {

        return ResponseEntity.ok(
                timetableService.createTimetable(request)
        );
    }

    // AUTOMATIC TIMETABLE GENERATION
    @PostMapping("/generate")
    public ResponseEntity<List<TimetableResponse>> generateTimetable(
            @Valid @RequestBody TimetableGenerateRequest request
    ) {

        return ResponseEntity.ok(
                timetableService.generateTimetable(request)
        );
    }

    // Get All Timetables
    @GetMapping
    public ResponseEntity<List<TimetableResponse>> getAllTimetables() {

        return ResponseEntity.ok(
                timetableService.getAllTimetables()
        );
    }

    // Search Timetable
    @GetMapping("/search")
    public ResponseEntity<List<TimetableResponse>> searchTimetable(
            @RequestParam String keyword
    ) {

        return ResponseEntity.ok(
                timetableService.searchTimetable(keyword)
        );
    }

    // Delete Timetable
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTimetable(
            @PathVariable Long id
    ) {

        timetableService.deleteTimetable(id);

        return ResponseEntity.ok(
                "Timetable Deleted Successfully"
        );
    }
}