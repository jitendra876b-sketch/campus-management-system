package com.campus.management.repository;

import com.campus.management.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByEmail(String email);

    Optional<Student> findByEnrollmentNumber(String enrollmentNumber);

    List<Student> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrEnrollmentNumberContainingIgnoreCase(
            String firstName,
            String lastName,
            String email,
            String enrollmentNumber
    );

    List<Student> findByDepartmentIgnoreCase(String department);

    List<Student> findBySemester(Integer semester);

    List<Student> findByDepartmentIgnoreCaseAndSemester(
            String department,
            Integer semester
    );

    boolean existsByEnrollmentNumber(String enrollmentNumber);

    boolean existsByEmail(String email);
}