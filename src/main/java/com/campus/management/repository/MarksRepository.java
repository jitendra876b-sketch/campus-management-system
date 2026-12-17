package com.campus.management.repository;

import com.campus.management.entity.Marks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {

    List<Marks> findByExam_ExamNameContainingIgnoreCase(String examName);

    // Delete all marks belonging to a student
    void deleteByStudent_Id(Long studentId);
}