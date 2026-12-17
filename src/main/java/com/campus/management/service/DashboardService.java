package com.campus.management.service;

import com.campus.management.dto.DashboardResponse;
import com.campus.management.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class DashboardService {

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;
    private final ExamRepository examRepository;
    private final FeeRepository feeRepository;
    private final AttendanceRepository attendanceRepository;

    public DashboardService(StudentRepository studentRepository,
                            TeacherRepository teacherRepository,
                            CourseRepository courseRepository,
                            ExamRepository examRepository,
                            FeeRepository feeRepository,
                            AttendanceRepository attendanceRepository) {

        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.courseRepository = courseRepository;
        this.examRepository = examRepository;
        this.feeRepository = feeRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public DashboardResponse getDashboardData() {

        DashboardResponse response = new DashboardResponse();

        response.setTotalStudents(studentRepository.count());
        response.setTotalTeachers(teacherRepository.count());
        response.setTotalCourses(courseRepository.count());
        response.setTotalExams(examRepository.count());

        response.setTotalFees(feeRepository.getTotalFees());

        response.setPendingFees(
                feeRepository.countByStatus("PENDING")
        );

        response.setTodayAttendance(
                attendanceRepository.countByAttendanceDate(LocalDate.now())
        );

        return response;
    }
}