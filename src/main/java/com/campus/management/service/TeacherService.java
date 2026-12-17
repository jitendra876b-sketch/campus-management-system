package com.campus.management.service;

import com.campus.management.dto.TeacherRequest;
import com.campus.management.dto.TeacherResponse;
import com.campus.management.entity.Role;
import com.campus.management.entity.Teacher;
import com.campus.management.entity.User;
import com.campus.management.exception.DuplicateResourceException;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.TeacherRepository;
import com.campus.management.repository.UserRepository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TeacherService {

    private final TeacherRepository teacherRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public TeacherService(
            TeacherRepository teacherRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.teacherRepository = teacherRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }


    // =========================================
    // ADD TEACHER
    // =========================================

    public TeacherResponse addTeacher(TeacherRequest request) {

        // Password must exist when creating teacher
        if (request.getPassword() == null ||
                request.getPassword().trim().isEmpty()) {

            throw new IllegalArgumentException(
                    "Password is required"
            );
        }


        if (teacherRepository
                .findByEmail(request.getEmail())
                .isPresent()) {

            throw new DuplicateResourceException(
                    "Teacher email already exists"
            );
        }


        if (teacherRepository
                .findByEmployeeId(request.getEmployeeId())
                .isPresent()) {

            throw new DuplicateResourceException(
                    "Employee ID already exists"
            );
        }


        // Check login account email
        if (userRepository
                .findByEmail(request.getEmail())
                .isPresent()) {

            throw new DuplicateResourceException(
                    "User email already exists"
            );
        }


        // Teacher username is email
        if (userRepository
                .findByUsername(request.getEmail())
                .isPresent()) {

            throw new DuplicateResourceException(
                    "Username already exists"
            );
        }


        // =========================================
        // CREATE TEACHER PROFILE
        // =========================================

        Teacher teacher = new Teacher();

        teacher.setFirstName(request.getFirstName());
        teacher.setLastName(request.getLastName());
        teacher.setEmail(request.getEmail());
        teacher.setEmployeeId(request.getEmployeeId());
        teacher.setPhone(request.getPhone());
        teacher.setDepartment(request.getDepartment());
        teacher.setDesignation(request.getDesignation());
        teacher.setRole(Role.TEACHER);


        Teacher savedTeacher =
                teacherRepository.save(teacher);


        // =========================================
        // CREATE LOGIN USER
        // =========================================

        User user = new User();

        user.setUsername(
                savedTeacher.getEmail()
        );

        user.setFullName(
                savedTeacher.getFirstName()
                        + " "
                        + savedTeacher.getLastName()
        );

        user.setEmail(
                savedTeacher.getEmail()
        );

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(Role.TEACHER);


        userRepository.save(user);


        return convertToResponse(savedTeacher);
    }


    // =========================================
    // GET ALL TEACHERS
    // =========================================

    public List<TeacherResponse> getAllTeachers() {

        return teacherRepository
                .findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }


    // =========================================
    // PAGINATION
    // =========================================

    public Page<TeacherResponse> getTeachers(
            int page,
            int size) {

        Pageable pageable =
                PageRequest.of(page, size);

        return teacherRepository
                .findAll(pageable)
                .map(this::convertToResponse);
    }


    // =========================================
    // SEARCH
    // =========================================

    public List<TeacherResponse> searchTeachers(
            String keyword) {

        return teacherRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrEmployeeIdContainingIgnoreCase(
                        keyword,
                        keyword,
                        keyword,
                        keyword
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // =========================================
    // FILTER BY DEPARTMENT
    // =========================================

    public List<TeacherResponse>
    getTeachersByDepartment(String department) {

        return teacherRepository
                .findByDepartmentIgnoreCase(department)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // =========================================
    // FILTER BY DESIGNATION
    // =========================================

    public List<TeacherResponse>
    getTeachersByDesignation(String designation) {

        return teacherRepository
                .findByDesignationIgnoreCase(designation)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // =========================================
    // FILTER BY DEPARTMENT + DESIGNATION
    // =========================================

    public List<TeacherResponse>
    getTeachersByDepartmentAndDesignation(
            String department,
            String designation) {

        return teacherRepository
                .findByDepartmentIgnoreCaseAndDesignationIgnoreCase(
                        department,
                        designation
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }


    // =========================================
    // GET TEACHER BY ID
    // =========================================

    public TeacherResponse getTeacherById(Long id) {

        Teacher teacher = findTeacher(id);

        return convertToResponse(teacher);
    }


    // =========================================
    // UPDATE TEACHER
    // =========================================

    public TeacherResponse updateTeacher(
            Long id,
            TeacherRequest request) {

        Teacher teacher = findTeacher(id);


        // =========================================
        // CHECK TEACHER EMAIL
        // =========================================

        teacherRepository
                .findByEmail(request.getEmail())
                .ifPresent(existingTeacher -> {

                    if (!existingTeacher.getId().equals(id)) {

                        throw new DuplicateResourceException(
                                "Teacher email already exists"
                        );
                    }
                });


        // =========================================
        // CHECK EMPLOYEE ID
        // =========================================

        teacherRepository
                .findByEmployeeId(request.getEmployeeId())
                .ifPresent(existingTeacher -> {

                    if (!existingTeacher.getId().equals(id)) {

                        throw new DuplicateResourceException(
                                "Employee ID already exists"
                        );
                    }
                });


        String oldEmail = teacher.getEmail();


        // =========================================
        // UPDATE TEACHER PROFILE
        // =========================================

        teacher.setFirstName(request.getFirstName());
        teacher.setLastName(request.getLastName());
        teacher.setEmail(request.getEmail());
        teacher.setEmployeeId(request.getEmployeeId());
        teacher.setPhone(request.getPhone());
        teacher.setDepartment(request.getDepartment());
        teacher.setDesignation(request.getDesignation());


        Teacher updatedTeacher =
                teacherRepository.save(teacher);


        // =========================================
        // UPDATE LOGIN ACCOUNT
        // =========================================

        userRepository
                .findByEmail(oldEmail)
                .ifPresent(user -> {

                    // Update username/email if teacher email changed
                    user.setUsername(
                            updatedTeacher.getEmail()
                    );

                    user.setEmail(
                            updatedTeacher.getEmail()
                    );

                    user.setFullName(
                            updatedTeacher.getFirstName()
                                    + " "
                                    + updatedTeacher.getLastName()
                    );


                    // Update password ONLY if user entered one
                    if (request.getPassword() != null &&
                            !request.getPassword().trim().isEmpty()) {

                        user.setPassword(
                                passwordEncoder.encode(
                                        request.getPassword()
                                )
                        );
                    }


                    userRepository.save(user);
                });


        return convertToResponse(updatedTeacher);
    }


    // =========================================
    // DELETE TEACHER
    // =========================================

    public void deleteTeacher(Long id) {

        Teacher teacher = findTeacher(id);


        userRepository
                .findByEmail(teacher.getEmail())
                .ifPresent(userRepository::delete);


        teacherRepository.delete(teacher);
    }


    // =========================================
    // FIND TEACHER
    // =========================================

    private Teacher findTeacher(Long id) {

        return teacherRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Teacher not found"
                        )
                );
    }


    // =========================================
    // CONVERT TO RESPONSE
    // =========================================

    private TeacherResponse convertToResponse(
            Teacher teacher) {

        TeacherResponse response =
                new TeacherResponse();

        response.setId(teacher.getId());
        response.setFirstName(teacher.getFirstName());
        response.setLastName(teacher.getLastName());
        response.setEmail(teacher.getEmail());
        response.setEmployeeId(teacher.getEmployeeId());
        response.setPhone(teacher.getPhone());
        response.setDepartment(teacher.getDepartment());
        response.setDesignation(teacher.getDesignation());

        return response;
    }
}