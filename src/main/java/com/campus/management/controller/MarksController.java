package com.campus.management.controller;

import com.campus.management.dto.MarksRequest;
import com.campus.management.dto.MarksResponse;
import com.campus.management.service.MarksService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/teacher/marks")
@CrossOrigin("*")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    // Add Marks
    @PostMapping
    public ResponseEntity<MarksResponse> addMarks(
            @Valid @RequestBody MarksRequest request) {

        return ResponseEntity.ok(
                marksService.addMarks(request)
        );
    }

    // Get All Marks
    @GetMapping
    public ResponseEntity<List<MarksResponse>> getAllMarks() {

        return ResponseEntity.ok(
                marksService.getAllMarks()
        );
    }

    // Search Marks
    @GetMapping("/search")
    public ResponseEntity<List<MarksResponse>> searchMarks(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                marksService.searchMarks(keyword)
        );
    }

    // Delete Marks
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteMarks(
            @PathVariable Long id) {

        marksService.deleteMarks(id);

        return ResponseEntity.ok("Marks Deleted Successfully");
    }
}
