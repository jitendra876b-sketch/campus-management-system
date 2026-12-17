package com.campus.management.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import lombok.Data;

@Data
public class TeacherRequest {

    @NotBlank(message = "First Name is required")
    private String firstName;

    @NotBlank(message = "Last Name is required")
    private String lastName;

    @NotBlank(message = "College Email is required")
    @Email(message = "Invalid Email")
    private String email;

    @NotBlank(message = "Employee ID is required")
    private String employeeId;


    // Password is required when ADDING a teacher.
    // During UPDATE, it can be empty.
    @Size(
            min = 6,
            message = "Password must be at least 6 characters"
    )
    private String password;


    @NotBlank(message = "Phone Number is required")
    @Pattern(
            regexp = "^[0-9]{10}$",
            message = "Phone Number must be exactly 10 digits"
    )
    private String phone;

    @NotBlank(message = "Department is required")
    private String department;

    @NotBlank(message = "Designation is required")
    private String designation;
}