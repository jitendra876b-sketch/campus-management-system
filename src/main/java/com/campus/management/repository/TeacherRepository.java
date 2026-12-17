package com.campus.management.repository;

import com.campus.management.entity.Teacher;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TeacherRepository extends JpaRepository<Teacher, Long> {

    Optional<Teacher> findByEmail(String email);

    Optional<Teacher> findByEmailIgnoreCase(String email);

    Optional<Teacher> findByEmployeeId(String employeeId);

    List<Teacher> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrEmployeeIdContainingIgnoreCase(
            String firstName,
            String lastName,
            String email,
            String employeeId
    );

    List<Teacher> findByDepartmentIgnoreCase(String department);

    List<Teacher> findByDesignationIgnoreCase(String designation);

    List<Teacher> findByDepartmentIgnoreCaseAndDesignationIgnoreCase(
            String department,
            String designation
    );
}