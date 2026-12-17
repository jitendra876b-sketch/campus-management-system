package com.campus.management.service;

import com.campus.management.dto.TimetableGenerateRequest;
import com.campus.management.dto.TimetableRequest;
import com.campus.management.dto.TimetableResponse;
import com.campus.management.entity.Course;
import com.campus.management.entity.Teacher;
import com.campus.management.entity.Timetable;
import com.campus.management.exception.ResourceNotFoundException;
import com.campus.management.repository.CourseRepository;
import com.campus.management.repository.TeacherRepository;
import com.campus.management.repository.TimetableRepository;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TimetableService {

    private final TimetableRepository timetableRepository;
    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;

    public TimetableService(
            TimetableRepository timetableRepository,
            TeacherRepository teacherRepository,
            CourseRepository courseRepository
    ) {
        this.timetableRepository = timetableRepository;
        this.teacherRepository = teacherRepository;
        this.courseRepository = courseRepository;
    }

    // Create Timetable Manually
    public TimetableResponse createTimetable(TimetableRequest request) {

        Teacher teacher = teacherRepository.findById(request.getTeacherId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Teacher Not Found"));

        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Course Not Found"));

        Timetable timetable = new Timetable();

        timetable.setDay(request.getDay());
        timetable.setStartTime(request.getStartTime());
        timetable.setEndTime(request.getEndTime());
        timetable.setRoomNo(request.getRoomNo());
        timetable.setTeacher(teacher);
        timetable.setCourse(course);

        Timetable saved = timetableRepository.save(timetable);

        return mapToResponse(saved);
    }

    // AUTOMATIC TIMETABLE GENERATION
    public List<TimetableResponse> generateTimetable(
            TimetableGenerateRequest request
    ) {

        List<TimetableResponse> generatedTimetable = new ArrayList<>();

        if (request.getTeacherIds() == null ||
                request.getTeacherIds().isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one teacher is required"
            );
        }

        if (request.getCourseIds() == null ||
                request.getCourseIds().isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one course is required"
            );
        }

        if (request.getDays() == null ||
                request.getDays().isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one day is required"
            );
        }

        if (request.getStartTimes() == null ||
                request.getStartTimes().isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one start time is required"
            );
        }

        if (request.getRoomNumbers() == null ||
                request.getRoomNumbers().isEmpty()) {

            throw new IllegalArgumentException(
                    "At least one room is required"
            );
        }

        int teacherIndex = 0;
        int dayIndex = 0;
        int timeIndex = 0;
        int roomIndex = 0;

        for (Long courseId : request.getCourseIds()) {

            Course course = courseRepository.findById(courseId)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Course Not Found: " + courseId
                            ));

            boolean scheduled = false;
            int attempts = 0;

            int maximumAttempts =
                    request.getDays().size()
                            * request.getStartTimes().size()
                            * request.getRoomNumbers().size()
                            * request.getTeacherIds().size();

            while (!scheduled && attempts < maximumAttempts) {

                Long teacherId = request.getTeacherIds().get(
                        teacherIndex % request.getTeacherIds().size()
                );

                String day = request.getDays().get(
                        dayIndex % request.getDays().size()
                );

                String startTime = request.getStartTimes().get(
                        timeIndex % request.getStartTimes().size()
                );

                String roomNo = request.getRoomNumbers().get(
                        roomIndex % request.getRoomNumbers().size()
                );

                Teacher teacher = teacherRepository.findById(teacherId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Teacher Not Found: " + teacherId
                                ));

                boolean teacherBusy =
                        timetableRepository
                                .existsByTeacher_IdAndDayAndStartTime(
                                        teacherId,
                                        day,
                                        startTime
                                );

                boolean roomBusy =
                        timetableRepository
                                .existsByRoomNoAndDayAndStartTime(
                                        roomNo,
                                        day,
                                        startTime
                                );

                if (!teacherBusy && !roomBusy) {

                    LocalTime start =
                            LocalTime.parse(startTime);

                    LocalTime end =
                            start.plusMinutes(
                                    request.getClassDurationMinutes()
                            );

                    Timetable timetable = new Timetable();

                    timetable.setDay(day);
                    timetable.setStartTime(start.toString());
                    timetable.setEndTime(end.toString());
                    timetable.setRoomNo(roomNo);
                    timetable.setTeacher(teacher);
                    timetable.setCourse(course);

                    Timetable saved =
                            timetableRepository.save(timetable);

                    generatedTimetable.add(
                            mapToResponse(saved)
                    );

                    scheduled = true;
                }

                teacherIndex++;
                timeIndex++;
                roomIndex++;

                if (timeIndex % request.getStartTimes().size() == 0) {
                    dayIndex++;
                }

                attempts++;
            }

            if (!scheduled) {

                throw new IllegalStateException(
                        "Unable to find an available timetable slot for course: "
                                + course.getCourseName()
                );
            }
        }

        return generatedTimetable;
    }

    // Get All Timetables
    public List<TimetableResponse> getAllTimetables() {

        return timetableRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Search Timetable By Day
    public List<TimetableResponse> searchTimetable(String keyword) {

        return timetableRepository
                .findByDayContainingIgnoreCase(keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Delete Timetable
    public void deleteTimetable(Long id) {

        Timetable timetable = timetableRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Timetable Not Found"
                        ));

        timetableRepository.delete(timetable);
    }

    // Convert Entity To Response
    private TimetableResponse mapToResponse(
            Timetable timetable
    ) {

        TimetableResponse response =
                new TimetableResponse();

        response.setId(timetable.getId());
        response.setDay(timetable.getDay());
        response.setStartTime(timetable.getStartTime());
        response.setEndTime(timetable.getEndTime());
        response.setRoomNo(timetable.getRoomNo());

        response.setTeacherName(
                timetable.getTeacher().getFirstName()
                        + " "
                        + timetable.getTeacher().getLastName()
        );

        response.setCourseName(
                timetable.getCourse().getCourseName()
        );

        return response;
    }
}