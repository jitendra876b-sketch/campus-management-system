package com.campus.management.dto;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class ExamRequest {

    @NotBlank(message = "Exam Name is required")
    private String examName;

    @NotNull(message = "Exam Date is required")
    @FutureOrPresent(message = "Exam Date cannot be in the past")
    private LocalDate examDate;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    public ExamRequest() {
    }

    public String getExamName() {
        return examName;
    }

    public void setExamName(String examName) {
        this.examName = examName;
    }

    public LocalDate getExamDate() {
        return examDate;
    }

    public void setExamDate(LocalDate examDate) {
        this.examDate = examDate;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }
}