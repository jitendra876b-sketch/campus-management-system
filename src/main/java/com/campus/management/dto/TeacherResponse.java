package com.campus.management.dto;

import lombok.Data;

@Data
public class TeacherResponse {

    private Long id;

    private String firstName;

    private String lastName;

    private String email;

    private String employeeId;

    private String phone;

    private String department;

    private String designation;

}