import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    ArrowBack,
    School,
    People,
    MenuBook,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import "./TeacherClasses.css";


function TeacherClasses() {

    const navigate = useNavigate();


    /*
     * Temporary class data.
     *
     * Later we will connect this page
     * to the backend so each teacher
     * sees only their assigned classes.
     */

    const classes = [
        {
            id: 1,
            course: "Computer Science",
            department: "Computer Science",
            semester: "Semester 1",
            students: 45,
        },
        {
            id: 2,
            course: "Database Management System",
            department: "Computer Science",
            semester: "Semester 3",
            students: 38,
        },
        {
            id: 3,
            course: "Java Programming",
            department: "Computer Science",
            semester: "Semester 5",
            students: 42,
        },
    ];


    return (

        <Box className="teacher-classes-page">


            {/* ================= HEADER ================= */}

            <Box className="teacher-classes-header">

                <Box>

                    <Button
                        startIcon={<ArrowBack />}
                        onClick={() =>
                            navigate("/teacher/dashboard")
                        }
                        className="teacher-back-button"
                    >
                        Back to Dashboard
                    </Button>


                    <Typography
                        className="teacher-classes-title"
                    >
                        My Classes
                    </Typography>


                    <Typography
                        className="teacher-classes-subtitle"
                    >
                        View your assigned classes and
                        their student information.
                    </Typography>

                </Box>

            </Box>


            {/* ================= CLASS LIST ================= */}

            <Box className="teacher-classes-grid">

                {classes.map((classItem) => (

                    <Card
                        key={classItem.id}
                        className="teacher-class-card"
                    >

                        <CardContent>


                            {/* COURSE */}

                            <Box className="teacher-class-icon-box">

                                <School
                                    className="teacher-class-icon"
                                />

                            </Box>


                            <Typography
                                className="teacher-class-course"
                            >
                                {classItem.course}
                            </Typography>


                            {/* DEPARTMENT */}

                            <Box className="teacher-class-detail">

                                <MenuBook
                                    className="teacher-detail-icon"
                                />

                                <Box>

                                    <Typography
                                        className="teacher-detail-label"
                                    >
                                        Department
                                    </Typography>

                                    <Typography
                                        className="teacher-detail-value"
                                    >
                                        {classItem.department}
                                    </Typography>

                                </Box>

                            </Box>


                            {/* SEMESTER */}

                            <Box className="teacher-class-detail">

                                <School
                                    className="teacher-detail-icon"
                                />

                                <Box>

                                    <Typography
                                        className="teacher-detail-label"
                                    >
                                        Semester
                                    </Typography>

                                    <Typography
                                        className="teacher-detail-value"
                                    >
                                        {classItem.semester}
                                    </Typography>

                                </Box>

                            </Box>


                            {/* STUDENTS */}

                            <Box className="teacher-class-detail">

                                <People
                                    className="teacher-detail-icon"
                                />

                                <Box>

                                    <Typography
                                        className="teacher-detail-label"
                                    >
                                        Students
                                    </Typography>

                                    <Typography
                                        className="teacher-detail-value"
                                    >
                                        {classItem.students} Students
                                    </Typography>

                                </Box>

                            </Box>


                            {/* VIEW STUDENTS */}

                            <Button
                                variant="contained"
                                fullWidth
                                className="teacher-view-students-button"
                                onClick={() =>

                                    navigate(
                                        `/teacher/classes/${classItem.id}`
                                    )

                                }
                            >
                                View Students
                            </Button>


                        </CardContent>

                    </Card>

                ))}

            </Box>


        </Box>

    );

}


export default TeacherClasses;