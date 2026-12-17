package com.campus.management.controller;

import com.campus.management.dto.AnswerSheetResponse;
import com.campus.management.service.AnswerSheetService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/teacher/answer-sheets")
@CrossOrigin("*")
public class AnswerSheetController {

    private final AnswerSheetService answerSheetService;

    public AnswerSheetController(
            AnswerSheetService answerSheetService) {

        this.answerSheetService = answerSheetService;
    }


    // =========================================
    // UPLOAD ANSWER SHEET
    // POST /api/teacher/answer-sheets
    // =========================================

    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<AnswerSheetResponse> uploadAnswerSheet(

            @RequestParam("teacherId") Long teacherId,

            @RequestParam("studentId") Long studentId,

            @RequestParam("courseId") Long courseId,

            @RequestParam("file") MultipartFile file

    ) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "Answer sheet file is required"
            );
        }

        AnswerSheetResponse response =
                answerSheetService.uploadAnswerSheet(
                        teacherId,
                        studentId,
                        courseId,
                        file
                );

        return ResponseEntity.ok(response);
    }


    // =========================================
    // GET ALL ANSWER SHEETS
    // GET /api/teacher/answer-sheets
    // =========================================

    @GetMapping
    public ResponseEntity<List<AnswerSheetResponse>>
    getAllAnswerSheets() {

        return ResponseEntity.ok(
                answerSheetService.getAllAnswerSheets()
        );
    }


    // =========================================
    // GET ANSWER SHEETS BY TEACHER
    // GET /api/teacher/answer-sheets/teacher/{teacherId}
    // =========================================

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<AnswerSheetResponse>>
    getAnswerSheetsByTeacher(
            @PathVariable("teacherId") Long teacherId) {

        return ResponseEntity.ok(
                answerSheetService
                        .getAnswerSheetsByTeacher(teacherId)
        );
    }


    // =========================================
    // GET ANSWER SHEETS BY STUDENT
    // GET /api/teacher/answer-sheets/student/{studentId}
    // =========================================

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<AnswerSheetResponse>>
    getAnswerSheetsByStudent(
            @PathVariable("studentId") Long studentId) {

        return ResponseEntity.ok(
                answerSheetService
                        .getAnswerSheetsByStudent(studentId)
        );
    }


    // =========================================
    // DELETE ANSWER SHEET
    // DELETE /api/teacher/answer-sheets/{id}
    // =========================================

    @DeleteMapping("/{id}")
    public ResponseEntity<String>
    deleteAnswerSheet(
            @PathVariable("id") Long id) {

        answerSheetService.deleteAnswerSheet(id);

        return ResponseEntity.ok(
                "Answer sheet deleted successfully"
        );
    }
}