package com.campus.management.controller;

import com.campus.management.dto.AssignmentRequest;
import com.campus.management.dto.AssignmentResponse;
import com.campus.management.service.AssignmentService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/assignments")
@CrossOrigin("*")
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @PostMapping
    public AssignmentResponse assignCourse(
            @RequestBody AssignmentRequest request) {

        return assignmentService.assignCourse(request);
    }
}