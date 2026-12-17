package com.campus.management.controller;

import com.campus.management.dto.StudentRequest;
import com.campus.management.dto.StudentResponse;
import com.campus.management.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/students")
@CrossOrigin("*")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    // =====================================================
    // MANUAL STUDENT CREATION IS REMOVED
    //
    // Students are created only through:
    // POST /api/admission
    // =====================================================


    // ================= GET STUDENTS =================

    @GetMapping
    public ResponseEntity<Page<StudentResponse>> getStudents(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {

        return ResponseEntity.ok(
                studentService.getStudents(
                        page,
                        size,
                        sortBy,
                        direction
                )
        );
    }


    // ================= SEARCH STUDENTS =================

    @GetMapping("/search")
    public ResponseEntity<List<StudentResponse>> searchStudents(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                studentService.searchStudents(keyword)
        );
    }


    // ================= FILTER BY DEPARTMENT =================

    @GetMapping("/filter/department")
    public ResponseEntity<List<StudentResponse>> getStudentsByDepartment(
            @RequestParam String department) {

        return ResponseEntity.ok(
                studentService.getStudentsByDepartment(department)
        );
    }


    // ================= FILTER BY SEMESTER =================

    @GetMapping("/filter/semester")
    public ResponseEntity<List<StudentResponse>> getStudentsBySemester(
            @RequestParam Integer semester) {

        return ResponseEntity.ok(
                studentService.getStudentsBySemester(semester)
        );
    }


    // ================= FILTER BY DEPARTMENT AND SEMESTER =================

    @GetMapping("/filter")
    public ResponseEntity<List<StudentResponse>>
    getStudentsByDepartmentAndSemester(
            @RequestParam String department,
            @RequestParam Integer semester) {

        return ResponseEntity.ok(
                studentService.getStudentsByDepartmentAndSemester(
                        department,
                        semester
                )
        );
    }


    // ================= GET STUDENT BY ID =================

    @GetMapping("/{id}")
    public ResponseEntity<StudentResponse> getStudent(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                studentService.getStudentById(id)
        );
    }


    // ================= UPDATE STUDENT =================

    @PutMapping("/{id}")
    public ResponseEntity<StudentResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody StudentRequest request) {

        return ResponseEntity.ok(
                studentService.updateStudent(id, request)
        );
    }


    // ================= DELETE STUDENT =================

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(
            @PathVariable Long id) {

        studentService.deleteStudent(id);

        return ResponseEntity.ok(
                "Student Deleted Successfully"
        );
    }
}