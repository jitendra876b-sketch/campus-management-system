import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
} from "@mui/material";

import {
    AssignmentTurnedIn,
    CalendarMonth,
    CloudUpload,
    Logout,
    School,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import "./TeacherDashboard.css";


function TeacherDashboard() {

    const navigate = useNavigate();


    // ================= GET LOGGED-IN TEACHER =================

    const username =
        localStorage.getItem("username") ||
        sessionStorage.getItem("username") ||
        "Teacher";


    // ================= LOGOUT =================

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("username");
        localStorage.removeItem("role");

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("role");

        navigate("/login");

    };


    return (

        <Box className="teacher-dashboard-page">


            {/* ================= HEADER ================= */}

            <Box className="teacher-dashboard-header">

                <Box>

                    <Typography
                        className="teacher-dashboard-title"
                    >
                        Teacher Portal
                    </Typography>

                    <Typography
                        className="teacher-dashboard-subtitle"
                    >
                        Welcome back, {username}
                    </Typography>

                </Box>


                <Button
                    variant="outlined"
                    startIcon={<Logout />}
                    onClick={handleLogout}
                    className="teacher-logout-button"
                >
                    Logout
                </Button>

            </Box>


            {/* ================= WELCOME ================= */}

            <Box className="teacher-welcome-card">

                <Typography
                    className="teacher-welcome-title"
                >
                    Welcome to your Teacher Dashboard
                </Typography>

                <Typography
                    className="teacher-welcome-text"
                >
                    Manage your classes, student attendance,
                    leave requests and answer sheets from
                    one place.
                </Typography>

            </Box>


            {/* ================= DASHBOARD CARDS ================= */}

            <Box className="teacher-dashboard-grid">


                {/* MARK ATTENDANCE */}

                <Card
                    className="teacher-dashboard-card"
                >

                    <CardContent>

                        <AssignmentTurnedIn
                            className="teacher-card-icon"
                        />

                        <Typography
                            className="teacher-card-title"
                        >
                            Mark Attendance
                        </Typography>

                        <Typography
                            className="teacher-card-description"
                        >
                            Mark and manage attendance
                            for students in your classes.
                        </Typography>

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() =>
                                navigate(
                                    "/teacher/attendance"
                                )
                            }
                        >
                            Mark Attendance
                        </Button>

                    </CardContent>

                </Card>


                {/* CLASS DETAILS */}

                <Card
                    className="teacher-dashboard-card"
                >

                    <CardContent>

                        <School
                            className="teacher-card-icon"
                        />

                        <Typography
                            className="teacher-card-title"
                        >
                            My Classes
                        </Typography>

                        <Typography
                            className="teacher-card-description"
                        >
                            View your assigned classes,
                            departments, courses and
                            student details.
                        </Typography>

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() =>
                                navigate(
                                    "/teacher/classes"
                                )
                            }
                        >
                            View Classes
                        </Button>

                    </CardContent>

                </Card>


                {/* APPLY LEAVE */}

                <Card
                    className="teacher-dashboard-card"
                >

                    <CardContent>

                        <CalendarMonth
                            className="teacher-card-icon"
                        />

                        <Typography
                            className="teacher-card-title"
                        >
                            Apply for Leave
                        </Typography>

                        <Typography
                            className="teacher-card-description"
                        >
                            Submit a leave request and
                            manage your leave applications.
                        </Typography>

                        <Button
                            variant="contained"
                            fullWidth
                            onClick={() =>
                                navigate(
                                    "/teacher/leave"
                                )
                            }
                        >
                            Apply for Leave
                        </Button>

                    </CardContent>

                </Card>




            </Box>

        </Box>

    );

}


export default TeacherDashboard;