package com.campus.management.repository;

import com.campus.management.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


import java.time.LocalDate;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    long countByAttendanceDate(LocalDate attendanceDate);

    List<Attendance> findByAttendanceDate(LocalDate attendanceDate);

    List<Attendance> findByPresent(Boolean present);

    List<Attendance> findByAttendanceDateAndPresent(
            LocalDate attendanceDate,
            Boolean present
    );

    void deleteByStudent_Id(Long studentId);
}