package com.campus.management.controller;

import com.campus.management.dto.ExamRequest;
import com.campus.management.dto.ExamResponse;
import com.campus.management.service.ExamService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/exams")
@CrossOrigin("*")
public class ExamController {

    private final ExamService examService;

    public ExamController(ExamService examService) {
        this.examService = examService;
    }


    // ================= CREATE EXAM =================

    @PostMapping
    public ResponseEntity<ExamResponse> createExam(
            @Valid @RequestBody ExamRequest request
    ) {

        return ResponseEntity.ok(
                examService.createExam(request)
        );
    }


    // ================= GET ALL EXAMS =================

    @GetMapping
    public ResponseEntity<List<ExamResponse>> getAllExams() {

        return ResponseEntity.ok(
                examService.getAllExams()
        );
    }


    // ================= SEARCH EXAMS =================

    @GetMapping("/search")
    public ResponseEntity<List<ExamResponse>> searchExams(
            @RequestParam String keyword
    ) {

        return ResponseEntity.ok(
                examService.searchExams(keyword)
        );
    }


    // ================= GET EXAM BY ID =================

    @GetMapping("/{id}")
    public ResponseEntity<ExamResponse> getExamById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                examService.getExamById(id)
        );
    }


    // ================= UPDATE EXAM =================

    @PutMapping("/{id}")
    public ResponseEntity<ExamResponse> updateExam(
            @PathVariable Long id,
            @Valid @RequestBody ExamRequest request
    ) {

        return ResponseEntity.ok(
                examService.updateExam(id, request)
        );
    }


    // ================= DELETE EXAM =================

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteExam(
            @PathVariable Long id
    ) {

        examService.deleteExam(id);

        return ResponseEntity.ok(
                "Exam Deleted Successfully"
        );
    }
}