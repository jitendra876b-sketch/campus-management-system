import {
    Alert,
    Box,
    Button,
    CircularProgress,
    FormControl,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Typography,
} from "@mui/material";

import {
    ArrowBack,
    Save,
} from "@mui/icons-material";

import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./TeacherAttendance.css";


const API_URL = "http://localhost:8080";


function TeacherAttendance() {

    const navigate = useNavigate();


    // =========================================
    // DATA
    // =========================================

    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);


    // =========================================
    // FORM
    // =========================================

    const [teacherId, setTeacherId] = useState("");
    const [courseId, setCourseId] = useState("");

    const [attendanceDate, setAttendanceDate] =
        useState(
            new Date().toISOString().split("T")[0]
        );


    // =========================================
    // ATTENDANCE STATUS
    // =========================================

    const [attendanceStatus, setAttendanceStatus] =
        useState({});


    // =========================================
    // PAGE STATE
    // =========================================

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // =========================================
    // GET TOKEN
    // =========================================

    const getToken = () => {

        return (
            localStorage.getItem("token") ||
            sessionStorage.getItem("token")
        );
    };


    // =========================================
    // AXIOS CONFIG
    // =========================================

    const getConfig = () => {

        const token = getToken();

        return {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        };
    };


    // =========================================
    // LOAD DATA
    // =========================================

    useEffect(() => {

        loadAttendanceData();

    }, []);


    const loadAttendanceData = async () => {

        try {

            setLoading(true);
            setError("");


            const [
                studentsResponse,
                teachersResponse,
                coursesResponse,
            ] = await Promise.all([


                // STUDENTS
                axios.get(
                    `${API_URL}/api/admin/students?size=100`,
                    getConfig()
                ),


                // TEACHERS
                axios.get(
                    `${API_URL}/api/admin/teachers`,
                    getConfig()
                ),


                // COURSES
                axios.get(
                    `${API_URL}/api/admin/courses`,
                    getConfig()
                ),

            ]);


            // =====================================
            // STUDENTS
            //
            // Your student API returns Page
            // =====================================

            const studentData =
                studentsResponse.data.content ||
                studentsResponse.data ||
                [];


            setStudents(studentData);


            // =====================================
            // TEACHERS
            // =====================================

            const teacherData =
                teachersResponse.data || [];

            setTeachers(teacherData);


            // =====================================
            // COURSES
            // =====================================

            const courseData =
                coursesResponse.data || [];

            setCourses(courseData);


            // =====================================
            // DEFAULT EVERY STUDENT = PRESENT
            // =====================================

            const initialStatus = {};

            studentData.forEach((student) => {

                initialStatus[student.id] = true;

            });

            setAttendanceStatus(initialStatus);


            // =====================================
            // AUTO SELECT LOGGED-IN TEACHER
            // =====================================

            const username =
                localStorage.getItem("username") ||
                sessionStorage.getItem("username");


            if (username) {

                const loggedInTeacher =
                    teacherData.find(
                        (teacher) =>
                            teacher.email === username ||
                            teacher.employeeId === username
                    );


                if (loggedInTeacher) {

                    setTeacherId(
                        String(loggedInTeacher.id)
                    );
                }
            }


        } catch (err) {

            console.error(
                "Failed to load attendance data:",
                err
            );


            if (err.response?.status === 401) {

                setError(
                    "Your login session has expired. Please login again."
                );

            } else if (err.response?.status === 403) {

                setError(
                    "You do not have permission to load attendance data."
                );

            } else {

                setError(
                    err.response?.data?.message ||
                    "Failed to load attendance data. Please check your backend APIs."
                );
            }


        } finally {

            setLoading(false);

        }
    };


    // =========================================
    // CHANGE ATTENDANCE STATUS
    // =========================================

    const handleStatusChange = (
        studentId,
        present
    ) => {

        setAttendanceStatus((previous) => ({

            ...previous,

            [studentId]: present,

        }));
    };


    // =========================================
    // SAVE ATTENDANCE
    // =========================================

    const handleSaveAttendance = async () => {

        setError("");
        setSuccess("");


        // =====================================
        // VALIDATION
        // =====================================

        if (!teacherId) {

            setError(
                "Please select your teacher profile."
            );

            return;
        }


        if (!courseId) {

            setError(
                "Please select a course."
            );

            return;
        }


        if (!attendanceDate) {

            setError(
                "Please select an attendance date."
            );

            return;
        }


        if (students.length === 0) {

            setError(
                "No students are available."
            );

            return;
        }


        try {

            setSaving(true);


            const requests =
                students.map((student) => {

                    return axios.post(

                        `${API_URL}/api/teacher/attendance`,

                        {

                            studentId:
                                Number(student.id),

                            teacherId:
                                Number(teacherId),

                            courseId:
                                Number(courseId),

                            attendanceDate:
                            attendanceDate,

                            present:
                                attendanceStatus[
                                    student.id
                                    ] ?? true,

                        },

                        getConfig()

                    );

                });


            await Promise.all(requests);


            setSuccess(
                "Attendance saved successfully for all students."
            );


        } catch (err) {

            console.error(
                "Failed to save attendance:",
                err
            );


            if (err.response?.status === 401) {

                setError(
                    "Your login session has expired. Please login again."
                );

            } else if (err.response?.status === 403) {

                setError(
                    "You do not have permission to save attendance."
                );

            } else {

                setError(
                    err.response?.data?.message ||
                    "Failed to save attendance."
                );
            }


        } finally {

            setSaving(false);

        }
    };


    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (

            <Box className="teacher-attendance-loading">

                <CircularProgress />

                <Typography>
                    Loading attendance data...
                </Typography>

            </Box>

        );
    }


    // =========================================
    // PAGE
    // =========================================

    return (

        <Box className="teacher-attendance-page">


            {/* =====================================
                HEADER
            ===================================== */}

            <Box className="teacher-attendance-header">

                <Box>

                    <Typography
                        className="teacher-attendance-title"
                    >
                        Mark Attendance
                    </Typography>


                    <Typography
                        className="teacher-attendance-subtitle"
                    >
                        Select your class details and mark
                        each student as present or absent.
                    </Typography>

                </Box>


                <Button
                    variant="outlined"
                    startIcon={<ArrowBack />}
                    onClick={() =>
                        navigate("/teacher/dashboard")
                    }
                >
                    Back to Dashboard
                </Button>

            </Box>


            {/* =====================================
                ERROR
            ===================================== */}

            {error && (

                <Alert
                    severity="error"
                    className="teacher-attendance-alert"
                >
                    {error}
                </Alert>

            )}


            {/* =====================================
                SUCCESS
            ===================================== */}

            {success && (

                <Alert
                    severity="success"
                    className="teacher-attendance-alert"
                >
                    {success}
                </Alert>

            )}


            {/* =====================================
                ATTENDANCE FORM
            ===================================== */}

            <Paper
                className="teacher-attendance-form"
                elevation={0}
            >


                {/* TEACHER */}

                <FormControl fullWidth>

                    <InputLabel>
                        Teacher
                    </InputLabel>


                    <Select
                        value={teacherId}
                        label="Teacher"
                        onChange={(event) =>
                            setTeacherId(
                                event.target.value
                            )
                        }
                    >

                        {teachers.map((teacher) => (

                            <MenuItem
                                key={teacher.id}
                                value={String(teacher.id)}
                            >

                                {teacher.firstName}{" "}
                                {teacher.lastName}
                                {" - "}
                                {teacher.department}

                            </MenuItem>

                        ))}

                    </Select>

                </FormControl>


                {/* COURSE */}

                <FormControl fullWidth>

                    <InputLabel>
                        Course
                    </InputLabel>


                    <Select
                        value={courseId}
                        label="Course"
                        onChange={(event) =>
                            setCourseId(
                                event.target.value
                            )
                        }
                    >

                        {courses.map((course) => (

                            <MenuItem
                                key={course.id}
                                value={String(course.id)}
                            >

                                {course.courseName}
                                {" - "}
                                {course.courseCode}

                            </MenuItem>

                        ))}

                    </Select>

                </FormControl>


                {/* DATE */}

                <Box className="teacher-date-field">

                    <Typography>
                        Attendance Date
                    </Typography>


                    <input
                        type="date"
                        value={attendanceDate}
                        onChange={(event) =>
                            setAttendanceDate(
                                event.target.value
                            )
                        }
                    />

                </Box>

            </Paper>


            {/* =====================================
                STUDENT TABLE
            ===================================== */}

            <Paper
                className="teacher-attendance-table-container"
                elevation={0}
            >

                <table className="teacher-attendance-table">

                    <thead>

                    <tr>

                        <th>
                            #
                        </th>

                        <th>
                            Student Name
                        </th>

                        <th>
                            Department
                        </th>

                        <th>
                            Semester
                        </th>

                        <th>
                            Attendance
                        </th>

                    </tr>

                    </thead>


                    <tbody>

                    {students.map(
                        (student, index) => (

                            <tr
                                key={student.id}
                            >

                                <td>
                                    {index + 1}
                                </td>


                                <td>
                                    {student.firstName}{" "}
                                    {student.lastName}
                                </td>


                                <td>
                                    {student.department}
                                </td>


                                <td>
                                    Semester {student.semester}
                                </td>


                                <td>

                                    <Box
                                        className="attendance-buttons"
                                    >

                                        <Button
                                            size="small"
                                            variant={
                                                attendanceStatus[
                                                    student.id
                                                    ] === true
                                                    ? "contained"
                                                    : "outlined"
                                            }
                                            onClick={() =>
                                                handleStatusChange(
                                                    student.id,
                                                    true
                                                )
                                            }
                                        >
                                            Present
                                        </Button>


                                        <Button
                                            size="small"
                                            color="error"
                                            variant={
                                                attendanceStatus[
                                                    student.id
                                                    ] === false
                                                    ? "contained"
                                                    : "outlined"
                                            }
                                            onClick={() =>
                                                handleStatusChange(
                                                    student.id,
                                                    false
                                                )
                                            }
                                        >
                                            Absent
                                        </Button>

                                    </Box>

                                </td>

                            </tr>

                        )
                    )}


                    {students.length === 0 && (

                        <tr>

                            <td
                                colSpan="5"
                                className="no-attendance-students"
                            >
                                No students found.
                            </td>

                        </tr>

                    )}

                    </tbody>

                </table>

            </Paper>


            {/* =====================================
                SAVE BUTTON
            ===================================== */}

            <Box className="teacher-attendance-save">

                <Button
                    variant="contained"
                    size="large"
                    startIcon={
                        saving
                            ? <CircularProgress size={20} />
                            : <Save />
                    }
                    disabled={saving}
                    onClick={handleSaveAttendance}
                >

                    {saving
                        ? "Saving..."
                        : "Save Attendance"
                    }

                </Button>

            </Box>

        </Box>

    );
}


export default TeacherAttendance;