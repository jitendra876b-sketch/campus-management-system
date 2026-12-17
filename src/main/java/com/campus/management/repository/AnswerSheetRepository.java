package com.campus.management.repository;

import com.campus.management.entity.AnswerSheet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnswerSheetRepository
        extends JpaRepository<AnswerSheet, Long> {

    // Get all answer sheets uploaded by a teacher
    List<AnswerSheet> findByTeacher_Id(Long teacherId);


    // Get all answer sheets of a student
    List<AnswerSheet> findByStudent_Id(Long studentId);


    // Get answer sheets for a specific course
    List<AnswerSheet> findByCourse_Id(Long courseId);


    // Get answer sheets for one student in one course
    List<AnswerSheet> findByStudent_IdAndCourse_Id(
            Long studentId,
            Long courseId
    );


    // Get answer sheets uploaded by a teacher for a course
    List<AnswerSheet> findByTeacher_IdAndCourse_Id(
            Long teacherId,
            Long courseId
    );
}