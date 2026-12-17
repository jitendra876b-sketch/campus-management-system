package com.campus.management.controller;

import com.campus.management.dto.AdmissionRequest;
import com.campus.management.dto.AdmissionResponse;
import com.campus.management.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admission")
@CrossOrigin("*")
public class AdmissionController {

    private final StudentService studentService;

    public AdmissionController(StudentService studentService) {
        this.studentService = studentService;
    }

    // PUBLIC ONLINE ADMISSION
    @PostMapping
    public ResponseEntity<AdmissionResponse> admitStudent(
            @Valid @RequestBody AdmissionRequest request) {

        return ResponseEntity.ok(
                studentService.admitStudent(request)
        );
    }
}