package com.campus.management.service;

import com.campus.management.dto.LoginRequest;
import com.campus.management.dto.LoginResponse;
import com.campus.management.dto.RegisterRequest;
import com.campus.management.dto.RegisterResponse;
import com.campus.management.entity.Role;
import com.campus.management.entity.Teacher;
import com.campus.management.entity.User;
import com.campus.management.exception.DuplicateResourceException;
import com.campus.management.repository.TeacherRepository;
import com.campus.management.repository.UserRepository;
import com.campus.management.security.JwtService;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;


    public AuthService(
            UserRepository userRepository,
            TeacherRepository teacherRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.teacherRepository = teacherRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }


    // =========================================
    // REGISTER
    // =========================================

    public RegisterResponse register(RegisterRequest request) {

        if (userRepository.findByUsername(
                request.getUsername()
        ).isPresent()) {

            throw new DuplicateResourceException(
                    "Username already exists"
            );
        }


        if (userRepository.findByEmail(
                request.getEmail()
        ).isPresent()) {

            throw new DuplicateResourceException(
                    "Email already exists"
            );
        }


        User user = new User();

        user.setUsername(request.getUsername());
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );
        user.setRole(request.getRole());


        User savedUser =
                userRepository.save(user);


        RegisterResponse response =
                new RegisterResponse();

        response.setId(savedUser.getId());
        response.setUsername(savedUser.getUsername());
        response.setFullName(savedUser.getFullName());
        response.setEmail(savedUser.getEmail());
        response.setRole(savedUser.getRole());
        response.setMessage(
                "User Registered Successfully"
        );

        return response;
    }


    // =========================================
    // LOGIN
    // =========================================

    public LoginResponse login(
            LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );


        User user = userRepository
                .findByUsername(
                        request.getUsername()
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"
                        )
                );


        String token =
                jwtService.generateToken(
                        user.getUsername()
                );


        LoginResponse response =
                new LoginResponse();


        // Normal User ID
        response.setId(user.getId());

        response.setToken(token);
        response.setUsername(
                user.getUsername()
        );
        response.setRole(user.getRole());


        // =========================================
        // GET REAL TEACHER ID
        // =========================================

        if (user.getRole() == Role.TEACHER) {

            Teacher teacher =
                    teacherRepository
                            .findByEmail(
                                    user.getEmail()
                            )
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Teacher profile not found for email: "
                                                    + user.getEmail()
                                    )
                            );

            response.setTeacherId(
                    teacher.getId()
            );
        }


        return response;
    }
}