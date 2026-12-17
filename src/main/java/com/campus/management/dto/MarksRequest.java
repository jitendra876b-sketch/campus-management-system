package com.campus.management.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public class MarksRequest {

    @NotNull(message = "Student ID is required")
    private Long studentId;

    @NotNull(message = "Teacher ID is required")
    private Long teacherId;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    @NotNull(message = "Exam ID is required")
    private Long examId;

    @NotNull(message = "Marks Obtained is required")
    @DecimalMin(value = "0.0", message = "Marks Obtained cannot be negative")
    private Double marksObtained;

    @NotNull(message = "Maximum Marks is required")
    @DecimalMin(value = "1.0", message = "Maximum Marks must be greater than 0")
    @DecimalMax(value = "1000.0", message = "Maximum Marks is too large")
    private Double maximumMarks;

    public MarksRequest() {
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public Long getTeacherId() {
        return teacherId;
    }

    public void setTeacherId(Long teacherId) {
        this.teacherId = teacherId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public void setCourseId(Long courseId) {
        this.courseId = courseId;
    }

    public Long getExamId() {
        return examId;
    }

    public void setExamId(Long examId) {
        this.examId = examId;
    }

    public Double getMarksObtained() {
        return marksObtained;
    }

    public void setMarksObtained(Double marksObtained) {
        this.marksObtained = marksObtained;
    }

    public Double getMaximumMarks() {
        return maximumMarks;
    }

    public void setMaximumMarks(Double maximumMarks) {
        this.maximumMarks = maximumMarks;
    }
}