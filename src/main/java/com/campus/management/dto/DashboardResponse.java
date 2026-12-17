package com.campus.management.dto;

public class DashboardResponse {

    private Long totalStudents;
    private Long totalTeachers;
    private Long totalCourses;
    private Long totalExams;
    private Double totalFees;
    private Long pendingFees;
    private Long todayAttendance;

    public DashboardResponse() {
    }

    public Long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(Long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public Long getTotalTeachers() {
        return totalTeachers;
    }

    public void setTotalTeachers(Long totalTeachers) {
        this.totalTeachers = totalTeachers;
    }

    public Long getTotalCourses() {
        return totalCourses;
    }

    public void setTotalCourses(Long totalCourses) {
        this.totalCourses = totalCourses;
    }

    public Long getTotalExams() {
        return totalExams;
    }

    public void setTotalExams(Long totalExams) {
        this.totalExams = totalExams;
    }

    public Double getTotalFees() {
        return totalFees;
    }

    public void setTotalFees(Double totalFees) {
        this.totalFees = totalFees;
    }

    public Long getPendingFees() {
        return pendingFees;
    }

    public void setPendingFees(Long pendingFees) {
        this.pendingFees = pendingFees;
    }

    public Long getTodayAttendance() {
        return todayAttendance;
    }

    public void setTodayAttendance(Long todayAttendance) {
        this.todayAttendance = todayAttendance;
    }
}