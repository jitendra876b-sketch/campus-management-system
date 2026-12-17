package com.campus.management.controller;

import com.campus.management.dto.CourseRequest;
import com.campus.management.dto.CourseResponse;
import com.campus.management.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


import java.util.List;

@RestController
@RequestMapping("/api/admin/courses")
@CrossOrigin("*")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // Add Course
    @PostMapping
    public CourseResponse addCourse(@Valid @RequestBody CourseRequest request) {

        System.out.println("CourseController reached");

        return courseService.addCourse(request);
    }

    // Get All Courses
    @GetMapping
    public List<CourseResponse> getAllCourses() {
        return courseService.getAllCourses();
    }

    // Search Courses
    @GetMapping("/search")
    public ResponseEntity<List<CourseResponse>> searchCourses(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                courseService.searchCourses(keyword)
        );
    }
    // Filter By Department
    @GetMapping("/filter/department")
    public ResponseEntity<List<CourseResponse>> getCoursesByDepartment(
            @RequestParam String department) {

        return ResponseEntity.ok(
                courseService.getCoursesByDepartment(department)
        );
    }

    // Filter By Credits
    @GetMapping("/filter/credits")
    public ResponseEntity<List<CourseResponse>> getCoursesByCredits(
            @RequestParam Integer credits) {

        return ResponseEntity.ok(
                courseService.getCoursesByCredits(credits)
        );
    }

    // Filter By Department And Credits
    @GetMapping("/filter")
    public ResponseEntity<List<CourseResponse>> getCoursesByDepartmentAndCredits(
            @RequestParam String department,
            @RequestParam Integer credits) {

        return ResponseEntity.ok(
                courseService.getCoursesByDepartmentAndCredits(
                        department,
                        credits
                )
        );
    }

    // Get Course By ID
    @GetMapping("/{id}")
    public ResponseEntity<CourseResponse> getCourse(@PathVariable Long id) {

        return ResponseEntity.ok(
                courseService.getCourseById(id)
        );
    }

    // Update Course
    @PutMapping("/{id}")
    public ResponseEntity<CourseResponse> updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody CourseRequest request) {

        return ResponseEntity.ok(
                courseService.updateCourse(id, request)
        );
    }

    // Delete Course
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCourse(@PathVariable Long id) {

        courseService.deleteCourse(id);

        return ResponseEntity.ok("Course Deleted Successfully");
    }
}
