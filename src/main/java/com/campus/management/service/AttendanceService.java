package com.campus.management.service;

import com.campus.management.dto.AttendanceRequest;
import com.campus.management.dto.AttendanceResponse;
import com.campus.management.entity.Attendance;
import com.campus.management.entity.Course;
import com.campus.management.entity.Student;
import com.campus.management.entity.Teacher;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.AttendanceRepository;
import com.campus.management.repository.CourseRepository;
import com.campus.management.repository.StudentRepository;
import com.campus.management.repository.TeacherRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            StudentRepository studentRepository,
            TeacherRepository teacherRepository,
            CourseRepository courseRepository) {

        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.courseRepository = courseRepository;
    }


    // ================= MARK ATTENDANCE =================

    public AttendanceResponse markAttendance(
            AttendanceRequest request) {

        Student student = studentRepository
                .findById(request.getStudentId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student Not Found"));

        Teacher teacher = teacherRepository
                .findById(request.getTeacherId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Teacher Not Found"));

        Course course = courseRepository
                .findById(request.getCourseId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Course Not Found"));

        Attendance attendance = new Attendance();

        attendance.setStudent(student);
        attendance.setTeacher(teacher);
        attendance.setCourse(course);
        attendance.setAttendanceDate(
                request.getAttendanceDate()
        );
        attendance.setPresent(
                request.getPresent()
        );

        Attendance savedAttendance =
                attendanceRepository.save(attendance);

        return mapToResponse(savedAttendance);
    }


    // ================= GET ALL ATTENDANCE =================

    public List<AttendanceResponse> getAllAttendance() {

        return attendanceRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= SEARCH BY DATE =================

    public List<AttendanceResponse> searchAttendance(
            LocalDate date) {

        return attendanceRepository
                .findByAttendanceDate(date)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= FILTER BY STATUS =================

    public List<AttendanceResponse> getAttendanceByPresent(
            Boolean present) {

        return attendanceRepository
                .findByPresent(present)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= FILTER BY DATE AND STATUS =================

    public List<AttendanceResponse>
    getAttendanceByDateAndPresent(
            LocalDate date,
            Boolean present) {

        return attendanceRepository
                .findByAttendanceDateAndPresent(date, present)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // ================= HELPER METHOD =================

    private AttendanceResponse mapToResponse(
            Attendance attendance) {

        AttendanceResponse response =
                new AttendanceResponse();

        response.setId(attendance.getId());

        response.setStudentName(
                attendance.getStudent().getFirstName()
                        + " "
                        + attendance.getStudent().getLastName()
        );

        response.setTeacherName(
                attendance.getTeacher().getFirstName()
                        + " "
                        + attendance.getTeacher().getLastName()
        );

        response.setCourseName(
                attendance.getCourse().getCourseName()
        );

        response.setAttendanceDate(
                attendance.getAttendanceDate()
        );

        response.setPresent(
                attendance.isPresent()
        );

        return response;
    }
}