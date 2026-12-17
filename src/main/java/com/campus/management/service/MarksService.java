package com.campus.management.service;

import com.campus.management.dto.MarksRequest;
import com.campus.management.dto.MarksResponse;
import com.campus.management.entity.*;
import com.campus.management.repository.*;
import org.springframework.stereotype.Service;
import com.campus.management.exception.ResourceNotFoundException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;
    private final ExamRepository examRepository;

    public MarksService(
            MarksRepository marksRepository,
            StudentRepository studentRepository,
            TeacherRepository teacherRepository,
            CourseRepository courseRepository,
            ExamRepository examRepository) {

        this.marksRepository = marksRepository;
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.courseRepository = courseRepository;
        this.examRepository = examRepository;
    }

    // Add Marks
    public MarksResponse addMarks(MarksRequest request) {

        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student Not Found"));

        Teacher teacher = teacherRepository.findById(request.getTeacherId())
                .orElseThrow(() -> new ResourceNotFoundException("Teacher Not Found"));

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course Not Found"));

        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new ResourceNotFoundException("Exam Not Found"));

        Marks marks = new Marks();

        marks.setStudent(student);
        marks.setTeacher(teacher);
        marks.setCourse(course);
        marks.setExam(exam);
        marks.setMarksObtained(request.getMarksObtained());
        marks.setMaximumMarks(request.getMaximumMarks());

        Marks savedMarks = marksRepository.save(marks);

        MarksResponse response = new MarksResponse();

        response.setId(savedMarks.getId());
        response.setStudentName(student.getFirstName() + " " + student.getLastName());
        response.setTeacherName(teacher.getFirstName() + " " + teacher.getLastName());
        response.setCourseName(course.getCourseName());
        response.setExamName(exam.getExamName());
        response.setMarksObtained(savedMarks.getMarksObtained());
        response.setMaximumMarks(savedMarks.getMaximumMarks());

        double percentage =
                (savedMarks.getMarksObtained() / savedMarks.getMaximumMarks()) * 100;

        response.setPercentage(percentage);

        return response;
    }

    // Get All Marks
    public List<MarksResponse> getAllMarks() {

        return marksRepository.findAll()
                .stream()
                .map(mark -> {

                    MarksResponse response = new MarksResponse();

                    response.setId(mark.getId());
                    response.setStudentName(
                            mark.getStudent().getFirstName() + " " +
                                    mark.getStudent().getLastName());

                    response.setTeacherName(
                            mark.getTeacher().getFirstName() + " " +
                                    mark.getTeacher().getLastName());

                    response.setCourseName(mark.getCourse().getCourseName());
                    response.setExamName(mark.getExam().getExamName());

                    response.setMarksObtained(mark.getMarksObtained());
                    response.setMaximumMarks(mark.getMaximumMarks());

                    response.setPercentage(
                            (mark.getMarksObtained() /
                                    mark.getMaximumMarks()) * 100);

                    return response;

                }).collect(Collectors.toList());
    }

    // Search Marks By Exam Name
    public List<MarksResponse> searchMarks(String keyword) {

        return marksRepository.findByExam_ExamNameContainingIgnoreCase(keyword)
                .stream()
                .map(mark -> {

                    MarksResponse response = new MarksResponse();

                    response.setId(mark.getId());

                    response.setStudentName(
                            mark.getStudent().getFirstName() + " " +
                                    mark.getStudent().getLastName());

                    response.setTeacherName(
                            mark.getTeacher().getFirstName() + " " +
                                    mark.getTeacher().getLastName());

                    response.setCourseName(mark.getCourse().getCourseName());
                    response.setExamName(mark.getExam().getExamName());

                    response.setMarksObtained(mark.getMarksObtained());
                    response.setMaximumMarks(mark.getMaximumMarks());

                    response.setPercentage(
                            (mark.getMarksObtained() /
                                    mark.getMaximumMarks()) * 100);

                    return response;

                }).collect(Collectors.toList());
    }

    // Delete Marks
    public void deleteMarks(Long id) {

        Marks marks = marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks Not Found"));

        marksRepository.delete(marks);
    }
}