package com.campus.management.service;

import com.campus.management.dto.AnswerSheetResponse;
import com.campus.management.entity.AnswerSheet;
import com.campus.management.entity.Course;
import com.campus.management.entity.Student;
import com.campus.management.entity.Teacher;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.AnswerSheetRepository;
import com.campus.management.repository.CourseRepository;
import com.campus.management.repository.StudentRepository;
import com.campus.management.repository.TeacherRepository;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;


@Service
public class AnswerSheetService {

    private final AnswerSheetRepository answerSheetRepository;
    private final TeacherRepository teacherRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;


    public AnswerSheetService(
            AnswerSheetRepository answerSheetRepository,
            TeacherRepository teacherRepository,
            StudentRepository studentRepository,
            CourseRepository courseRepository) {

        this.answerSheetRepository = answerSheetRepository;
        this.teacherRepository = teacherRepository;
        this.studentRepository = studentRepository;
        this.courseRepository = courseRepository;
    }


    // =========================================
    // UPLOAD ANSWER SHEET
    // =========================================

    public AnswerSheetResponse uploadAnswerSheet(
            Long teacherId,
            Long studentId,
            Long courseId,
            MultipartFile file) throws IOException {

        // ---------- FIND TEACHER ----------

        Teacher teacher = teacherRepository
                .findById(teacherId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Teacher not found"
                        )
                );


        // ---------- FIND STUDENT ----------

        Student student = studentRepository
                .findById(studentId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Student not found"
                        )
                );


        // ---------- FIND COURSE ----------

        Course course = courseRepository
                .findById(courseId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Course not found"
                        )
                );


        // ---------- VALIDATE FILE ----------

        if (file == null || file.isEmpty()) {

            throw new IllegalArgumentException(
                    "Please select an answer sheet image"
            );
        }


        String contentType = file.getContentType();

        if (contentType == null ||
                !contentType.startsWith("image/")) {

            throw new IllegalArgumentException(
                    "Only image files are allowed"
            );
        }


        // ---------- CREATE UPLOAD FOLDER ----------

        String uploadDirectory = "uploads/answer-sheets";

        Path uploadPath = Paths.get(uploadDirectory);

        if (!Files.exists(uploadPath)) {

            Files.createDirectories(uploadPath);
        }


        // ---------- CREATE UNIQUE FILE NAME ----------

        String originalFileName =
                file.getOriginalFilename();

        String extension = "";

        if (originalFileName != null &&
                originalFileName.contains(".")) {

            extension = originalFileName.substring(
                    originalFileName.lastIndexOf(".")
            );
        }


        String uniqueFileName =
                UUID.randomUUID().toString()
                        + extension;


        // ---------- SAVE FILE ----------

        Path filePath =
                uploadPath.resolve(uniqueFileName);

        Files.copy(
                file.getInputStream(),
                filePath
        );


        // ---------- SAVE DATABASE DETAILS ----------

        AnswerSheet answerSheet =
                new AnswerSheet();

        answerSheet.setTeacher(teacher);
        answerSheet.setStudent(student);
        answerSheet.setCourse(course);

        answerSheet.setFileName(
                originalFileName
        );

        answerSheet.setFilePath(
                "/uploads/answer-sheets/"
                        + uniqueFileName
        );

        answerSheet.setUploadedAt(
                LocalDateTime.now()
        );


        AnswerSheet savedAnswerSheet =
                answerSheetRepository.save(
                        answerSheet
                );


        return mapToResponse(
                savedAnswerSheet
        );
    }


    // =========================================
    // GET ALL ANSWER SHEETS
    // =========================================

    public List<AnswerSheetResponse>
    getAllAnswerSheets() {

        return answerSheetRepository
                .findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // =========================================
    // GET ANSWER SHEETS BY TEACHER
    // =========================================

    public List<AnswerSheetResponse>
    getAnswerSheetsByTeacher(
            Long teacherId) {

        return answerSheetRepository
                .findByTeacher_Id(teacherId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // =========================================
    // GET ANSWER SHEETS BY STUDENT
    // =========================================

    public List<AnswerSheetResponse>
    getAnswerSheetsByStudent(
            Long studentId) {

        return answerSheetRepository
                .findByStudent_Id(studentId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // =========================================
    // DELETE ANSWER SHEET
    // =========================================

    public void deleteAnswerSheet(
            Long id) {

        AnswerSheet answerSheet =
                answerSheetRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Answer sheet not found"
                                )
                        );


        // Delete physical file

        try {

            String savedPath =
                    answerSheet.getFilePath();

            String relativePath =
                    savedPath.replaceFirst("^/", "");

            Path filePath =
                    Paths.get(relativePath);

            Files.deleteIfExists(filePath);

        } catch (IOException e) {

            throw new RuntimeException(
                    "Could not delete answer sheet file"
            );
        }


        // Delete database record

        answerSheetRepository.delete(
                answerSheet
        );
    }


    // =========================================
    // MAP RESPONSE
    // =========================================

    private AnswerSheetResponse
    mapToResponse(
            AnswerSheet answerSheet) {

        AnswerSheetResponse response =
                new AnswerSheetResponse();

        response.setId(
                answerSheet.getId()
        );


        response.setTeacherId(
                answerSheet.getTeacher().getId()
        );

        response.setTeacherName(
                answerSheet.getTeacher().getFirstName()
                        + " "
                        + answerSheet.getTeacher().getLastName()
        );


        response.setStudentId(
                answerSheet.getStudent().getId()
        );

        response.setStudentName(
                answerSheet.getStudent().getFirstName()
                        + " "
                        + answerSheet.getStudent().getLastName()
        );


        response.setCourseId(
                answerSheet.getCourse().getId()
        );

        response.setCourseName(
                answerSheet.getCourse().getCourseName()
        );


        response.setFileName(
                answerSheet.getFileName()
        );

        response.setFilePath(
                answerSheet.getFilePath()
        );

        response.setUploadedAt(
                answerSheet.getUploadedAt()
        );


        return response;
    }
}