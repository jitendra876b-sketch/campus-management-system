import {
    Box,
    Button,
    CircularProgress,
    Typography,
} from "@mui/material";

import {
    ArrowBack,
    People,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import "./TeacherClassStudents.css";


function TeacherClassStudents() {

    const navigate = useNavigate();
    const { classId } = useParams();

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /*
     * Temporary class information.
     *
     * Later we will connect classes and teachers
     * properly in the backend.
     */

    const classDetails = {
        1: {
            course: "Computer Science",
            department: "Computer Science",
            semester: 1,
        },
        2: {
            course: "Database Management System",
            department: "Computer Science",
            semester: 3,
        },
        3: {
            course: "Java Programming",
            department: "Computer Science",
            semester: 5,
        },
    };


    const selectedClass = classDetails[classId];


    // ================= GET STUDENTS =================

    useEffect(() => {

        const fetchStudents = async () => {

            try {

                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token") ||
                    sessionStorage.getItem("token");


                const response = await fetch(
                    `http://localhost:8080/api/admin/students/filter?department=${encodeURIComponent(
                        selectedClass.department
                    )}&semester=${selectedClass.semester}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );


                if (!response.ok) {
                    throw new Error(
                        "Failed to load students"
                    );
                }


                const data = await response.json();

                setStudents(data);

            } catch (err) {

                setError(
                    err.message ||
                    "Unable to load students"
                );

            } finally {

                setLoading(false);

            }

        };


        if (selectedClass) {
            fetchStudents();
        } else {
            setLoading(false);
            setError("Class not found");
        }

    }, [classId]);


    return (

        <Box className="teacher-class-students-page">


            {/* ================= HEADER ================= */}

            <Box className="teacher-class-students-header">

                <Button
                    startIcon={<ArrowBack />}
                    onClick={() =>
                        navigate("/teacher/classes")
                    }
                    className="teacher-back-button"
                >
                    Back to My Classes
                </Button>


                <Typography
                    className="teacher-class-students-title"
                >
                    {selectedClass?.course || "Class Students"}
                </Typography>


                {selectedClass && (

                    <Typography
                        className="teacher-class-students-subtitle"
                    >
                        {selectedClass.department}
                        {" • "}
                        Semester {selectedClass.semester}
                    </Typography>

                )}

            </Box>


            {/* ================= ERROR ================= */}

            {error && (

                <Box className="teacher-students-error">

                    {error}

                </Box>

            )}


            {/* ================= LOADING ================= */}

            {loading && (

                <Box className="teacher-students-loading">

                    <CircularProgress />

                </Box>

            )}


            {/* ================= STUDENTS ================= */}

            {!loading && !error && (

                <Box className="teacher-students-container">


                    <Box className="teacher-students-count">

                        <People />

                        <Typography>

                            Total Students: {students.length}

                        </Typography>

                    </Box>


                    {students.length === 0 ? (

                        <Typography
                            className="teacher-no-students"
                        >
                            No students found for this class.
                        </Typography>

                    ) : (

                        <Box
                            className="teacher-students-table-container"
                        >

                            <table
                                className="teacher-students-table"
                            >

                                <thead>

                                <tr>

                                    <th>#</th>

                                    <th>
                                        Enrollment Number
                                    </th>

                                    <th>
                                        Student Name
                                    </th>

                                    <th>
                                        Email
                                    </th>

                                    <th>
                                        Phone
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
                                                {
                                                    student.enrollmentNumber
                                                }
                                            </td>

                                            <td>
                                                {student.firstName}
                                                {" "}
                                                {student.lastName}
                                            </td>

                                            <td>
                                                {student.email}
                                            </td>

                                            <td>
                                                {student.phone}
                                            </td>

                                        </tr>

                                    )
                                )}

                                </tbody>

                            </table>

                        </Box>

                    )}

                </Box>

            )}


        </Box>

    );

}


export default TeacherClassStudents;