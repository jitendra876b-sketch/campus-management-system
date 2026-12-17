package com.campus.management.repository;

import com.campus.management.entity.Fee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeeRepository extends JpaRepository<Fee, Long> {

    long countByStatus(String status);

    @Query("SELECT COALESCE(SUM(f.amount), 0) FROM Fee f")
    Double getTotalFees();

    List<Fee> findByStatusContainingIgnoreCase(String status);

    List<Fee> findByStatusIgnoreCase(String status);

    // Delete all fees belonging to a student
    void deleteByStudent_Id(Long studentId);
}