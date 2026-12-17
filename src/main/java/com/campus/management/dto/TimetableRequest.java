package com.campus.management.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

public class TimetableRequest {

    @NotBlank(message = "Day is required")
    private String day;

    @NotBlank(message = "Start Time is required")
    @Pattern(
            regexp = "^([01]\\d|2[0-3]):([0-5]\\d)$",
            message = "Start Time must be in HH:mm format"
    )
    private String startTime;

    @NotBlank(message = "End Time is required")
    @Pattern(
            regexp = "^([01]\\d|2[0-3]):([0-5]\\d)$",
            message = "End Time must be in HH:mm format"
    )
    private String endTime;

    @NotBlank(message = "Room Number is required")
    private String roomNo;

    @NotNull(message = "Teacher ID is required")
    private Long teacherId;

    @NotNull(message = "Course ID is required")
    private Long courseId;

    public TimetableRequest() {
    }

    public String getDay() {
        return day;
    }

    public void setDay(String day) {
        this.day = day;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getRoomNo() {
        return roomNo;
    }

    public void setRoomNo(String roomNo) {
        this.roomNo = roomNo;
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
}