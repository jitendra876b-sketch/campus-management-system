package com.campus.management.service;

import com.campus.management.dto.AssignmentRequest;
import com.campus.management.dto.AssignmentResponse;
import com.campus.management.entity.Course;
import com.campus.management.entity.CourseAssignment;
import com.campus.management.entity.Student;
import com.campus.management.entity.Teacher;
import com.campus.management.repository.CourseAssignmentRepository;
import com.campus.management.repository.CourseRepository;
import com.campus.management.repository.StudentRepository;
import com.campus.management.repository.TeacherRepository;
import org.springframework.stereotype.Service;
import com.campus.management.exception.ResourceNotFoundException;

@Service
public class AssignmentService {

    private final CourseAssignmentRepository assignmentRepository;
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;

    public AssignmentService(
            CourseAssignmentRepository assignmentRepository,
            TeacherRepository teacherRepository,
            StudentRepository studentRepository,
            CourseRepository courseRepository) {

        this.assignmentRepository = assignmentRepository;
        this.teacherRepository = teacherRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }

    public AssignmentResponse assignCourse(AssignmentRequest request) {

        Teacher teacher = teacherRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new ResourceNotFoundException("Teacher Not Found"));

        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student Not Found"));

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course Not Found"));

        CourseAssignment assignment = new CourseAssignment();

        assignment.setTeacher(teacher);
        assignment.setStudent(student);
        assignment.setCourse(course);

        assignmentRepository.save(assignment);

        AssignmentResponse response = new AssignmentResponse();

        response.setId(assignment.getId());
        response.setTeacherName(
                teacher.getFirstName() + " " + teacher.getLastName());
        response.setStudentName(
                student.getFirstName() + " " + student.getLastName());
        response.setCourseName(course.getCourseName());

        return response;
    }
}