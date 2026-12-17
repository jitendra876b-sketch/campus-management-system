package com.campus.management.service;

import com.campus.management.dto.ExamRequest;
import com.campus.management.dto.ExamResponse;
import com.campus.management.entity.Course;
import com.campus.management.entity.Exam;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.CourseRepository;
import com.campus.management.repository.ExamRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExamService {

    private final ExamRepository examRepository;
    private final CourseRepository courseRepository;

    public ExamService(
            ExamRepository examRepository,
            CourseRepository courseRepository
    ) {
        this.examRepository = examRepository;
        this.courseRepository = courseRepository;
    }

    // ================= CREATE EXAM =================

    public ExamResponse createExam(ExamRequest request) {

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Course Not Found"));

        Exam exam = new Exam();

        exam.setExamName(request.getExamName());
        exam.setExamDate(request.getExamDate());
        exam.setCourse(course);

        Exam savedExam = examRepository.save(exam);

        return mapToResponse(savedExam);
    }


    // ================= GET ALL EXAMS =================

    public List<ExamResponse> getAllExams() {

        return examRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // ================= SEARCH EXAMS =================

    public List<ExamResponse> searchExams(String keyword) {

        return examRepository
                .findByExamNameContainingIgnoreCase(keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // ================= GET EXAM BY ID =================

    public ExamResponse getExamById(Long id) {

        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam Not Found"));

        return mapToResponse(exam);
    }


    // ================= UPDATE EXAM =================

    public ExamResponse updateExam(
            Long id,
            ExamRequest request
    ) {

        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam Not Found"));

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Course Not Found"));

        exam.setExamName(request.getExamName());
        exam.setExamDate(request.getExamDate());
        exam.setCourse(course);

        Exam updatedExam = examRepository.save(exam);

        return mapToResponse(updatedExam);
    }


    // ================= DELETE EXAM =================

    public void deleteExam(Long id) {

        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam Not Found"));

        examRepository.delete(exam);
    }


    // ================= HELPER METHOD =================

    private ExamResponse mapToResponse(Exam exam) {

        ExamResponse response = new ExamResponse();

        response.setId(exam.getId());
        response.setExamName(exam.getExamName());
        response.setExamDate(exam.getExamDate());

        if (exam.getCourse() != null) {
            response.setCourseName(
                    exam.getCourse().getCourseName()
            );
        }

        return response;
    }
}