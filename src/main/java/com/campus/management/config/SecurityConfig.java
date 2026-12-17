package com.campus.management.config;

import com.campus.management.security.CustomUserDetailsService;
import com.campus.management.security.JwtAuthenticationFilter;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.http.HttpMethod;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;


@Configuration
public class SecurityConfig {

    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;


    public SecurityConfig(
            CustomUserDetailsService userDetailsService,
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.userDetailsService = userDetailsService;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }


    // =========================================
    // PASSWORD ENCODER
    // =========================================

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }


    // =========================================
    // AUTHENTICATION MANAGER
    // =========================================

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration)
            throws Exception {

        return configuration.getAuthenticationManager();
    }


    // =========================================
    // CORS CONFIGURATION
    // =========================================

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();


        configuration.setAllowedOrigins(
                List.of(
                        "http://localhost:5173",
                        "http://localhost:5174"
                )
        );


        configuration.setAllowedMethods(
                List.of(
                        "GET",
                        "POST",
                        "PUT",
                        "DELETE",
                        "PATCH",
                        "OPTIONS"
                )
        );


        configuration.setAllowedHeaders(
                List.of(
                        "Authorization",
                        "Content-Type",
                        "Accept",
                        "Origin",
                        "X-Requested-With"
                )
        );


        configuration.setExposedHeaders(
                List.of("Authorization")
        );


        configuration.setAllowCredentials(false);


        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();


        source.registerCorsConfiguration(
                "/**",
                configuration
        );


        return source;
    }


    // =========================================
    // SECURITY FILTER CHAIN
    // =========================================

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http)
            throws Exception {

        http

                // Disable CSRF for REST API
                .csrf(csrf -> csrf.disable())


                // Enable CORS
                .cors(cors ->
                        cors.configurationSource(
                                corsConfigurationSource()
                        )
                )


                // Stateless JWT authentication
                .sessionManagement(session ->
                        session.sessionCreationPolicy(
                                SessionCreationPolicy.STATELESS
                        )
                )


                .userDetailsService(userDetailsService)


                // =========================================
                // AUTHORIZATION RULES
                // =========================================

                .authorizeHttpRequests(auth -> auth


                        // =================================
                        // PUBLIC AUTH APIs
                        // =================================

                        .requestMatchers(
                                "/api/auth/**"
                        ).permitAll()


                        // =================================
                        // PUBLIC ADMISSION APIs
                        // =================================

                        .requestMatchers(
                                "/api/admission",
                                "/api/admission/**"
                        ).permitAll()


                        // =================================
                        // TEACHER READ ACCESS
                        //
                        // Teachers need to read students,
                        // teachers and courses for attendance.
                        //
                        // GET only.
                        // They cannot POST, PUT or DELETE.
                        // =================================

                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/admin/students",
                                "/api/admin/students/**"
                        ).hasAnyRole(
                                "ADMIN",
                                "TEACHER"
                        )


                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/admin/teachers",
                                "/api/admin/teachers/**"
                        ).hasAnyRole(
                                "ADMIN",
                                "TEACHER"
                        )


                        .requestMatchers(
                                HttpMethod.GET,
                                "/api/admin/courses",
                                "/api/admin/courses/**"
                        ).hasAnyRole(
                                "ADMIN",
                                "TEACHER"
                        )


                        // =================================
                        // ALL OTHER ADMIN APIs
                        // ADMIN ONLY
                        // =================================

                        .requestMatchers(
                                "/api/admin/**"
                        ).hasRole("ADMIN")


                        // =================================
                        // TEACHER APIs
                        // =================================

                        .requestMatchers(
                                "/api/teacher/**"
                        ).hasAnyRole(
                                "ADMIN",
                                "TEACHER"
                        )


                        // =================================
                        // EVERYTHING ELSE
                        // =================================

                        .anyRequest()
                        .authenticated()
                )


                // =========================================
                // JWT FILTER
                // =========================================

                .addFilterBefore(
                        jwtAuthenticationFilter,
                        UsernamePasswordAuthenticationFilter.class
                )


                // HTTP BASIC
                .httpBasic(
                        Customizer.withDefaults()
                );


        return http.build();
    }
}