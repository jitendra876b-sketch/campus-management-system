package com.campus.management.service;

import com.campus.management.dto.CourseRequest;
import com.campus.management.dto.CourseResponse;
import com.campus.management.entity.Course;
import com.campus.management.exception.DuplicateResourceException;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CourseService {

    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // ================= ADD COURSE =================

    public CourseResponse addCourse(CourseRequest request) {

        if (courseRepository.findByCourseCode(request.getCourseCode()).isPresent()) {
            throw new DuplicateResourceException("Course Code already exists");
        }

        if (courseRepository.findByCourseName(request.getCourseName()).isPresent()) {
            throw new DuplicateResourceException("Course Name already exists");
        }

        Course course = new Course();

        course.setCourseCode(request.getCourseCode());
        course.setCourseName(request.getCourseName());
        course.setCredits(request.getCredits());
        course.setDepartment(request.getDepartment());

        Course savedCourse = courseRepository.save(course);

        return mapToResponse(savedCourse);
    }

    // ================= GET ALL COURSES =================

    public List<CourseResponse> getAllCourses() {

        return courseRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ================= SEARCH COURSES =================

    public List<CourseResponse> searchCourses(String keyword) {

        return courseRepository
                .findByCourseNameContainingIgnoreCaseOrCourseCodeContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
                        keyword,
                        keyword,
                        keyword
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ================= FILTER BY DEPARTMENT =================

    public List<CourseResponse> getCoursesByDepartment(String department) {

        return courseRepository
                .findByDepartmentIgnoreCase(department)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ================= FILTER BY CREDITS =================

    public List<CourseResponse> getCoursesByCredits(Integer credits) {

        return courseRepository
                .findByCredits(credits)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ================= FILTER BY DEPARTMENT + CREDITS =================

    public List<CourseResponse> getCoursesByDepartmentAndCredits(
            String department,
            Integer credits) {

        return courseRepository
                .findByDepartmentIgnoreCaseAndCredits(
                        department,
                        credits
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // ================= GET COURSE BY ID =================

    public CourseResponse getCourseById(Long id) {

        Course course = findCourse(id);

        return mapToResponse(course);
    }

    // ================= UPDATE COURSE =================

    public CourseResponse updateCourse(
            Long id,
            CourseRequest request) {

        Course course = findCourse(id);

        // Check whether another course already uses this course code
        courseRepository.findByCourseCode(request.getCourseCode())
                .ifPresent(existingCourse -> {
                    if (!existingCourse.getId().equals(id)) {
                        throw new DuplicateResourceException(
                                "Course Code already exists"
                        );
                    }
                });

        // Check whether another course already uses this course name
        courseRepository.findByCourseName(request.getCourseName())
                .ifPresent(existingCourse -> {
                    if (!existingCourse.getId().equals(id)) {
                        throw new DuplicateResourceException(
                                "Course Name already exists"
                        );
                    }
                });

        course.setCourseCode(request.getCourseCode());
        course.setCourseName(request.getCourseName());
        course.setCredits(request.getCredits());
        course.setDepartment(request.getDepartment());

        Course updatedCourse = courseRepository.save(course);

        return mapToResponse(updatedCourse);
    }

    // ================= DELETE COURSE =================

    public void deleteCourse(Long id) {

        Course course = findCourse(id);

        courseRepository.delete(course);
    }

    // ================= HELPER: FIND COURSE =================

    private Course findCourse(Long id) {

        return courseRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Course not found")
                );
    }

    // ================= HELPER: MAP TO RESPONSE =================

    private CourseResponse mapToResponse(Course course) {

        CourseResponse response = new CourseResponse();

        response.setId(course.getId());
        response.setCourseCode(course.getCourseCode());
        response.setCourseName(course.getCourseName());
        response.setCredits(course.getCredits());
        response.setDepartment(course.getDepartment());

        return response;
    }
}