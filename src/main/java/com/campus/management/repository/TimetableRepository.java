package com.campus.management.repository;

import com.campus.management.entity.Timetable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimetableRepository
        extends JpaRepository<Timetable, Long> {

    // Search timetable by day
    List<Timetable> findByDayContainingIgnoreCase(String day);

    // Check whether a teacher already has a class at this time
    boolean existsByTeacher_IdAndDayAndStartTime(
            Long teacherId,
            String day,
            String startTime
    );

    // Check whether a room is already occupied at this time
    boolean existsByRoomNoAndDayAndStartTime(
            String roomNo,
            String day,
            String startTime
    );
}