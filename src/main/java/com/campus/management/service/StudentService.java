package com.campus.management.service;

import com.campus.management.dto.AdmissionRequest;
import com.campus.management.dto.AdmissionResponse;
import com.campus.management.dto.StudentRequest;
import com.campus.management.dto.StudentResponse;
import com.campus.management.entity.Student;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.AttendanceRepository;
import com.campus.management.repository.FeeRepository;
import com.campus.management.repository.MarksRepository;
import com.campus.management.repository.StudentRepository;

import jakarta.transaction.Transactional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.Year;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MarksRepository marksRepository;
    private final FeeRepository feeRepository;

    public StudentService(
            StudentRepository studentRepository,
            AttendanceRepository attendanceRepository,
            MarksRepository marksRepository,
            FeeRepository feeRepository) {

        this.studentRepository = studentRepository;
        this.attendanceRepository = attendanceRepository;
        this.marksRepository = marksRepository;
        this.feeRepository = feeRepository;
    }

    // ================= ONLINE ADMISSION =================

    @Transactional
    public AdmissionResponse admitStudent(AdmissionRequest request) {

        String registrationNumber = generateRegistrationNumber();

        String collegeEmail = generateCollegeEmail(
                request.getFirstName(),
                request.getDepartment(),
                registrationNumber
        );

        // Extra safety: if email somehow already exists,
        // generate a new registration number and email.
        while (studentRepository.existsByEmail(collegeEmail)) {

            registrationNumber = generateRegistrationNumber();

            collegeEmail = generateCollegeEmail(
                    request.getFirstName(),
                    request.getDepartment(),
                    registrationNumber
            );
        }

        Student student = new Student();

        student.setFirstName(cleanName(request.getFirstName()));
        student.setLastName(cleanName(request.getLastName()));
        student.setEmail(collegeEmail);
        student.setEnrollmentNumber(registrationNumber);
        student.setPhone(request.getPhone().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setSemester(request.getSemester());

        Student savedStudent = studentRepository.save(student);

        AdmissionResponse response = new AdmissionResponse();

        response.setStudentId(savedStudent.getId());
        response.setFirstName(savedStudent.getFirstName());
        response.setLastName(savedStudent.getLastName());
        response.setRegistrationNumber(savedStudent.getEnrollmentNumber());
        response.setCollegeEmail(savedStudent.getEmail());
        response.setDepartment(savedStudent.getDepartment());
        response.setSemester(savedStudent.getSemester());

        response.setMessage(
                "Admission completed successfully. Your registration number and college email have been generated."
        );

        return response;
    }

    // ================= GENERATE REGISTRATION NUMBER =================

    private String generateRegistrationNumber() {

        String registrationNumber;

        do {
            registrationNumber = String.valueOf(
                    ThreadLocalRandom.current()
                            .nextInt(10000, 100000)
            );
        } while (
                studentRepository.existsByEnrollmentNumber(
                        registrationNumber
                )
        );

        return registrationNumber;
    }

    // ================= GENERATE COLLEGE EMAIL =================

    private String generateCollegeEmail(
            String firstName,
            String department,
            String registrationNumber) {

        String admissionYear = String.valueOf(Year.now().getValue());

        String departmentCode = createDepartmentCode(department);

        String cleanFirstName = firstName
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]", "");

        if (cleanFirstName.isBlank()) {
            cleanFirstName = "student";
        }

        return admissionYear
                + departmentCode
                + cleanFirstName
                + registrationNumber
                + "@collagename.edu.in";
    }

    // ================= CREATE DEPARTMENT CODE =================

    private String createDepartmentCode(String department) {

        String cleanedDepartment = department
                .trim()
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9 ]", "");

        String[] words = cleanedDepartment.split("\\s+");

        StringBuilder code = new StringBuilder();

        for (String word : words) {
            if (!word.isBlank()) {
                code.append(word.charAt(0));
            }
        }

        if (code.length() == 0) {
            return "st";
        }

        // Example:
        // Computer Science -> cs
        // Information Technology -> it
        return code.toString();
    }

    // ================= CLEAN NAME =================

    private String cleanName(String value) {

        return value
                .trim()
                .replaceAll("\\s+", " ");
    }

    // ================= GET ALL STUDENTS =================

    public List<StudentResponse> getAllStudents() {

        return studentRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    // ================= SEARCH STUDENTS =================

    public List<StudentResponse> searchStudents(String keyword) {

        return studentRepository
                .findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrEnrollmentNumberContainingIgnoreCase(
                        keyword,
                        keyword,
                        keyword,
                        keyword
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // ================= FILTER BY DEPARTMENT =================

    public List<StudentResponse> getStudentsByDepartment(
            String department) {

        return studentRepository
                .findByDepartmentIgnoreCase(department)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // ================= FILTER BY SEMESTER =================

    public List<StudentResponse> getStudentsBySemester(
            Integer semester) {

        return studentRepository
                .findBySemester(semester)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // ================= FILTER BY DEPARTMENT AND SEMESTER =================

    public List<StudentResponse> getStudentsByDepartmentAndSemester(
            String department,
            Integer semester) {

        return studentRepository
                .findByDepartmentIgnoreCaseAndSemester(
                        department,
                        semester
                )
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // ================= PAGINATION AND SORTING =================

    public Page<StudentResponse> getStudents(
            int page,
            int size,
            String sortBy,
            String direction) {

        Sort sort = direction.equalsIgnoreCase("desc")
                ? Sort.by(sortBy).descending()
                : Sort.by(sortBy).ascending();

        Pageable pageable = PageRequest.of(page, size, sort);

        return studentRepository.findAll(pageable)
                .map(this::convertToResponse);
    }

    // ================= GET STUDENT BY ID =================

    public StudentResponse getStudentById(Long id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Student Not Found"
                        )
                );

        return convertToResponse(student);
    }

    // ================= UPDATE STUDENT =================

    public StudentResponse updateStudent(
            Long id,
            StudentRequest request) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Student Not Found"
                        )
                );

        /*
         * Email and Enrollment Number are NOT changed here.
         * They are generated automatically during admission
         * and should remain unique permanent identifiers.
         */

        student.setFirstName(cleanName(request.getFirstName()));
        student.setLastName(cleanName(request.getLastName()));
        student.setPhone(request.getPhone().trim());
        student.setDepartment(request.getDepartment().trim());
        student.setSemester(request.getSemester());

        Student updatedStudent = studentRepository.save(student);

        return convertToResponse(updatedStudent);
    }

    // ================= DELETE STUDENT =================

    @Transactional
    public void deleteStudent(Long id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Student Not Found"
                        )
                );

        // Delete attendance records
        attendanceRepository.deleteByStudent_Id(id);

        // Delete marks records
        marksRepository.deleteByStudent_Id(id);

        // Delete fee records
        feeRepository.deleteByStudent_Id(id);

        // Delete student
        studentRepository.delete(student);
    }

    // ================= HELPER METHOD =================

    private StudentResponse convertToResponse(Student student) {

        StudentResponse response = new StudentResponse();

        response.setId(student.getId());
        response.setFirstName(student.getFirstName());
        response.setLastName(student.getLastName());
        response.setEmail(student.getEmail());
        response.setEnrollmentNumber(student.getEnrollmentNumber());
        response.setPhone(student.getPhone());
        response.setDepartment(student.getDepartment());
        response.setSemester(student.getSemester());

        return response;
    }
}