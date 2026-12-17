package com.campus.management.controller;
import org.springframework.http.ResponseEntity;
import com.campus.management.dto.TeacherRequest;
import com.campus.management.dto.TeacherResponse;
import com.campus.management.service.TeacherService;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;

import java.util.List;

@RestController
@RequestMapping("/api/admin/teachers")
@CrossOrigin("*")
public class TeacherController {

    private final TeacherService teacherService;

    public TeacherController(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    @PostMapping
    public TeacherResponse addTeacher(@Valid @RequestBody TeacherRequest request) {

        System.out.println("TeacherController reached");

        return teacherService.addTeacher(request);
    }


    @GetMapping
    public List<TeacherResponse> getAllTeachers() {
        return teacherService.getAllTeachers();
    }

    // Get Teachers With Pagination
    @GetMapping("/page")
    public ResponseEntity<Page<TeacherResponse>> getTeachers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return ResponseEntity.ok(
                teacherService.getTeachers(page, size)
        );
    }


    @GetMapping("/search")
    public ResponseEntity<List<TeacherResponse>> searchTeachers(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                teacherService.searchTeachers(keyword)
        );
    }

    // Filter By Department
    @GetMapping("/filter/department")
    public ResponseEntity<List<TeacherResponse>> getTeachersByDepartment(
            @RequestParam String department) {

        return ResponseEntity.ok(
                teacherService.getTeachersByDepartment(department)
        );
    }

    // Filter By Designation
    @GetMapping("/filter/designation")
    public ResponseEntity<List<TeacherResponse>> getTeachersByDesignation(
            @RequestParam String designation) {

        return ResponseEntity.ok(
                teacherService.getTeachersByDesignation(designation)
        );
    }

    // Filter By Department And Designation
    @GetMapping("/filter")
    public ResponseEntity<List<TeacherResponse>> getTeachersByDepartmentAndDesignation(
            @RequestParam String department,
            @RequestParam String designation) {

        return ResponseEntity.ok(
                teacherService.getTeachersByDepartmentAndDesignation(
                        department,
                        designation
                )
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeacherResponse> getTeacher(@PathVariable Long id) {

        return ResponseEntity.ok(
                teacherService.getTeacherById(id)
        );
    }
    @PutMapping("/{id}")
    public ResponseEntity<TeacherResponse> updateTeacher(
            @PathVariable Long id,
            @Valid @RequestBody TeacherRequest request) {

        return ResponseEntity.ok(
                teacherService.updateTeacher(id, request)
        );
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTeacher(
            @PathVariable Long id) {

        teacherService.deleteTeacher(id);

        return ResponseEntity.ok("Teacher Deleted Successfully");
    }

}
