package com.campus.management.repository;

import com.campus.management.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    Optional<Course> findByCourseCode(String courseCode);

    Optional<Course> findByCourseName(String courseName);
    List<Course> findByCourseNameContainingIgnoreCaseOrCourseCodeContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
            String courseName,
            String courseCode,
            String department
    );
    List<Course> findByDepartmentIgnoreCase(String department);

    List<Course> findByCredits(Integer credits);

    List<Course> findByDepartmentIgnoreCaseAndCredits(
            String department,
            Integer credits
    );

}
