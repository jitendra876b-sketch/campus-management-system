package com.campus.management.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

public class TimetableGenerateRequest {

    @NotNull(message = "Teacher IDs are required")
    private List<Long> teacherIds;

    @NotNull(message = "Course IDs are required")
    private List<Long> courseIds;

    @NotNull(message = "Days are required")
    private List<String> days;

    @NotNull(message = "Start times are required")
    private List<String> startTimes;

    @NotNull(message = "Rooms are required")
    private List<String> roomNumbers;

    @NotNull(message = "Class duration is required")
    @Positive(message = "Class duration must be greater than 0")
    private Integer classDurationMinutes;

    public TimetableGenerateRequest() {
    }

    public List<Long> getTeacherIds() {
        return teacherIds;
    }

    public void setTeacherIds(List<Long> teacherIds) {
        this.teacherIds = teacherIds;
    }

    public List<Long> getCourseIds() {
        return courseIds;
    }

    public void setCourseIds(List<Long> courseIds) {
        this.courseIds = courseIds;
    }

    public List<String> getDays() {
        return days;
    }

    public void setDays(List<String> days) {
        this.days = days;
    }

    public List<String> getStartTimes() {
        return startTimes;
    }

    public void setStartTimes(List<String> startTimes) {
        this.startTimes = startTimes;
    }

    public List<String> getRoomNumbers() {
        return roomNumbers;
    }

    public void setRoomNumbers(List<String> roomNumbers) {
        this.roomNumbers = roomNumbers;
    }

    public Integer getClassDurationMinutes() {
        return classDurationMinutes;
    }

    public void setClassDurationMinutes(Integer classDurationMinutes) {
        this.classDurationMinutes = classDurationMinutes;
    }
}