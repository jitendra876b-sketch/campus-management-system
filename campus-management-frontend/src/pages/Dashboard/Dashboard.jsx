import { useEffect, useState } from "react";

import {
    AccessTime,
    ArrowUpward,
    Groups,
    MenuBook,
    People,
    Payments,
    TrendingUp,
} from "@mui/icons-material";

import {
    Box,
    Card,
    CardContent,
    Chip,
    Divider,
    LinearProgress,
    Typography,
} from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import { getStudents } from "../../api/studentApi";
import { getTeachers } from "../../api/teacherApi";
import { getCourses } from "../../api/courseApi";
import { getTotalFees } from "../../api/feeApi";
import { getAttendanceByDate } from "../../api/attendanceApi";

import "./Dashboard.css";


const activities = [
    {
        title: "New student registered",
        description: "A new student was added to the system",
        time: "10 minutes ago",
    },
    {
        title: "Attendance updated",
        description: "Student attendance was updated",
        time: "32 minutes ago",
    },
    {
        title: "Fee payment received",
        description: "A student fee payment was recorded",
        time: "1 hour ago",
    },
    {
        title: "New course added",
        description: "A new course was added to the system",
        time: "2 hours ago",
    },
];


function Dashboard() {

    /* =========================================
       STUDENT STATE
    ========================================== */

    const [studentCount, setStudentCount] = useState(0);
    const [studentLoading, setStudentLoading] = useState(true);


    /* =========================================
       TEACHER STATE
    ========================================== */

    const [teacherCount, setTeacherCount] = useState(0);
    const [teacherLoading, setTeacherLoading] = useState(true);


    /* =========================================
       COURSE STATE
    ========================================== */

    const [courseCount, setCourseCount] = useState(0);
    const [courseLoading, setCourseLoading] = useState(true);


    /* =========================================
       FEE STATE
    ========================================== */

    const [totalFees, setTotalFees] = useState(0);
    const [feeLoading, setFeeLoading] = useState(true);


    /* =========================================
       ATTENDANCE STATE
    ========================================== */

    const [presentCount, setPresentCount] = useState(0);
    const [absentCount, setAbsentCount] = useState(0);
    const [attendancePercentage, setAttendancePercentage] = useState(0);
    const [attendanceLoading, setAttendanceLoading] = useState(true);


    /* =========================================
       LOAD STUDENTS
    ========================================== */

    useEffect(() => {

        const loadStudentCount = async () => {

            try {

                const data = await getStudents({
                    page: 0,
                    size: 1,
                    sortBy: "id",
                    direction: "asc",
                });

                console.log(
                    "Student API response:",
                    data
                );

                setStudentCount(
                    data?.totalElements ?? 0
                );

            } catch (error) {

                console.error(
                    "Failed to load student count:",
                    error
                );

                setStudentCount(0);

            } finally {

                setStudentLoading(false);

            }

        };

        loadStudentCount();

    }, []);


    /* =========================================
       LOAD TEACHERS
    ========================================== */

    useEffect(() => {

        const loadTeacherCount = async () => {

            try {

                const data = await getTeachers();

                console.log(
                    "Teacher API response:",
                    data
                );

                setTeacherCount(
                    Array.isArray(data)
                        ? data.length
                        : 0
                );

            } catch (error) {

                console.error(
                    "Failed to load teacher count:",
                    error
                );

                setTeacherCount(0);

            } finally {

                setTeacherLoading(false);

            }

        };

        loadTeacherCount();

    }, []);


    /* =========================================
       LOAD COURSES
    ========================================== */

    useEffect(() => {

        const loadCourseCount = async () => {

            try {

                const data = await getCourses();

                console.log(
                    "Course API response:",
                    data
                );

                setCourseCount(
                    Array.isArray(data)
                        ? data.length
                        : 0
                );

            } catch (error) {

                console.error(
                    "Failed to load course count:",
                    error
                );

                setCourseCount(0);

            } finally {

                setCourseLoading(false);

            }

        };

        loadCourseCount();

    }, []);


    /* =========================================
       LOAD TOTAL FEES
    ========================================== */

    useEffect(() => {

        const loadTotalFees = async () => {

            try {

                const data = await getTotalFees();

                console.log(
                    "Total Fees API response:",
                    data
                );

                setTotalFees(
                    Number(data) || 0
                );

            } catch (error) {

                console.error(
                    "Failed to load total fees:",
                    error
                );

                setTotalFees(0);

            } finally {

                setFeeLoading(false);

            }

        };

        loadTotalFees();

    }, []);


    /* =========================================
       LOAD TODAY'S ATTENDANCE
    ========================================== */

    useEffect(() => {

        const loadTodayAttendance = async () => {

            try {

                /*
                 * Java LocalDate expects:
                 * YYYY-MM-DD
                 */

                const today =
                    new Date()
                        .toISOString()
                        .split("T")[0];

                const data =
                    await getAttendanceByDate(today);

                console.log(
                    "Today's Attendance API response:",
                    data
                );


                if (!Array.isArray(data)) {

                    setPresentCount(0);
                    setAbsentCount(0);
                    setAttendancePercentage(0);

                    return;
                }


                const total = data.length;

                const present = data.filter(
                    (attendance) =>
                        attendance.present === true
                ).length;

                const absent =
                    total - present;


                const percentage =
                    total > 0
                        ? Math.round(
                            (present / total) * 100
                        )
                        : 0;


                setPresentCount(present);
                setAbsentCount(absent);
                setAttendancePercentage(
                    percentage
                );

            } catch (error) {

                console.error(
                    "Failed to load today's attendance:",
                    error
                );

                setPresentCount(0);
                setAbsentCount(0);
                setAttendancePercentage(0);

            } finally {

                setAttendanceLoading(false);

            }

        };

        loadTodayAttendance();

    }, []);


    /* =========================================
       FORMATTED FEE
    ========================================== */

    const formattedTotalFees = feeLoading
        ? "..."
        : `₹${totalFees.toLocaleString("en-IN")}`;


    /* =========================================
       DASHBOARD STATISTICS
    ========================================== */

    const statistics = [

        {
            title: "Total Students",

            value: studentLoading
                ? "..."
                : studentCount.toLocaleString(),

            change: "Live",

            description: "from database",

            icon: <People />,

            className: "students-card",
        },

        {
            title: "Total Teachers",

            value: teacherLoading
                ? "..."
                : teacherCount.toLocaleString(),

            change: "Live",

            description: "from database",

            icon: <Groups />,

            className: "teachers-card",
        },

        {
            title: "Total Courses",

            value: courseLoading
                ? "..."
                : courseCount.toLocaleString(),

            change: "Live",

            description: "from database",

            icon: <MenuBook />,

            className: "courses-card",
        },

        {
            title: "Total Fees",

            value: formattedTotalFees,

            change: "Live",

            description: "from database",

            icon: <Payments />,

            className: "fees-card",
        },

    ];


    return (

        <DashboardLayout>

            {/* =========================================
                PAGE HEADER
            ========================================== */}

            <Box className="dashboard-page-header">

                <Box>

                    <Typography className="dashboard-welcome">
                        Welcome back, Administrator 👋
                    </Typography>

                    <Typography className="dashboard-description">
                        Here's what's happening on your campus today.
                    </Typography>

                </Box>


                <Box className="dashboard-date">

                    <AccessTime />

                    <Typography>
                        Academic Year 2026
                    </Typography>

                </Box>

            </Box>


            {/* =========================================
                STATISTICS
            ========================================== */}

            <Box className="statistics-grid">

                {statistics.map((stat) => (

                    <Card
                        key={stat.title}
                        className={`stat-card ${stat.className}`}
                        elevation={0}
                    >

                        <CardContent>

                            <Box className="stat-card-top">

                                <Box className="stat-icon">
                                    {stat.icon}
                                </Box>


                                <Chip
                                    icon={<ArrowUpward />}
                                    label={stat.change}
                                    className="stat-change"
                                    size="small"
                                />

                            </Box>


                            <Typography className="stat-title">
                                {stat.title}
                            </Typography>


                            <Typography className="stat-value">
                                {stat.value}
                            </Typography>


                            <Typography className="stat-description">
                                {stat.description}
                            </Typography>

                        </CardContent>

                    </Card>

                ))}

            </Box>


            {/* =========================================
                MIDDLE SECTION
            ========================================== */}

            <Box className="dashboard-middle-grid">


                {/* =====================================
                    ATTENDANCE
                ====================================== */}

                <Card
                    className="dashboard-panel attendance-panel"
                    elevation={0}
                >

                    <CardContent>

                        <Box className="panel-header">

                            <Box>

                                <Typography className="panel-title">
                                    Attendance Overview
                                </Typography>

                                <Typography className="panel-subtitle">
                                    Today's overall attendance
                                </Typography>

                            </Box>


                            <Box className="attendance-percentage">

                                {attendanceLoading
                                    ? "..."
                                    : `${attendancePercentage}%`}

                            </Box>

                        </Box>


                        <Box className="attendance-chart">

                            <Box className="attendance-circle">

                                <Typography>

                                    {attendanceLoading
                                        ? "..."
                                        : `${attendancePercentage}%`}

                                </Typography>

                                <span>
                                    Present
                                </span>

                            </Box>


                            <Box className="attendance-details">


                                {/* PRESENT */}

                                <Box className="attendance-detail">

                                    <span className="attendance-dot present" />

                                    <Box>

                                        <Typography>
                                            Present
                                        </Typography>

                                        <strong>

                                            {attendanceLoading
                                                ? "..."
                                                : presentCount.toLocaleString()}

                                        </strong>

                                    </Box>

                                </Box>


                                {/* ABSENT */}

                                <Box className="attendance-detail">

                                    <span className="attendance-dot absent" />

                                    <Box>

                                        <Typography>
                                            Absent
                                        </Typography>

                                        <strong>

                                            {attendanceLoading
                                                ? "..."
                                                : absentCount.toLocaleString()}

                                        </strong>

                                    </Box>

                                </Box>


                            </Box>

                        </Box>


                        <LinearProgress
                            variant="determinate"
                            value={attendancePercentage}
                            className="attendance-progress"
                        />

                    </CardContent>

                </Card>


                {/* =====================================
                    RECENT ACTIVITY
                ====================================== */}

                <Card
                    className="dashboard-panel activity-panel"
                    elevation={0}
                >

                    <CardContent>

                        <Box className="panel-header">

                            <Box>

                                <Typography className="panel-title">
                                    Recent Activity
                                </Typography>

                                <Typography className="panel-subtitle">
                                    Latest campus updates
                                </Typography>

                            </Box>


                            <TrendingUp className="panel-header-icon" />

                        </Box>


                        <Box className="activity-list">

                            {activities.map(
                                (activity, index) => (

                                    <Box
                                        key={activity.title}
                                        className="activity-item"
                                    >

                                        <Box className="activity-dot">
                                            {index + 1}
                                        </Box>


                                        <Box className="activity-content">

                                            <Typography className="activity-title">
                                                {activity.title}
                                            </Typography>


                                            <Typography className="activity-description">
                                                {activity.description}
                                            </Typography>


                                            <Typography className="activity-time">
                                                {activity.time}
                                            </Typography>

                                        </Box>

                                    </Box>

                                )
                            )}

                        </Box>

                    </CardContent>

                </Card>

            </Box>


            {/* =========================================
                BOTTOM SECTION
            ========================================== */}

            <Box className="dashboard-bottom-grid">


                {/* =====================================
                    QUICK ACTIONS
                ====================================== */}

                <Card
                    className="dashboard-panel quick-actions-panel"
                    elevation={0}
                >

                    <CardContent>

                        <Typography className="panel-title">
                            Quick Actions
                        </Typography>


                        <Typography className="panel-subtitle">
                            Frequently used management functions
                        </Typography>


                        <Box className="quick-actions-grid">


                            <Box className="quick-action">

                                <Box className="quick-action-icon">
                                    <People />
                                </Box>

                                <Typography>
                                    Add Student
                                </Typography>

                            </Box>


                            <Box className="quick-action">

                                <Box className="quick-action-icon">
                                    <Groups />
                                </Box>

                                <Typography>
                                    Add Teacher
                                </Typography>

                            </Box>


                            <Box className="quick-action">

                                <Box className="quick-action-icon">
                                    <MenuBook />
                                </Box>

                                <Typography>
                                    Add Course
                                </Typography>

                            </Box>


                            <Box className="quick-action">

                                <Box className="quick-action-icon">
                                    <Payments />
                                </Box>

                                <Typography>
                                    Record Fee
                                </Typography>

                            </Box>


                        </Box>

                    </CardContent>

                </Card>


                {/* =====================================
                    CAMPUS SUMMARY
                ====================================== */}

                <Card
                    className="dashboard-panel summary-panel"
                    elevation={0}
                >

                    <CardContent>

                        <Typography className="panel-title">
                            Campus Summary
                        </Typography>


                        <Typography className="panel-subtitle">
                            Current academic statistics
                        </Typography>


                        <Box className="summary-list">


                            {/* STUDENTS */}

                            <Box className="summary-row">

                                <Typography>
                                    Active Students
                                </Typography>

                                <strong>

                                    {studentLoading
                                        ? "..."
                                        : studentCount.toLocaleString()}

                                </strong>

                            </Box>


                            <Divider />


                            {/* TEACHERS */}

                            <Box className="summary-row">

                                <Typography>
                                    Active Teachers
                                </Typography>

                                <strong>

                                    {teacherLoading
                                        ? "..."
                                        : teacherCount.toLocaleString()}

                                </strong>

                            </Box>


                            <Divider />


                            {/* COURSES */}

                            <Box className="summary-row">

                                <Typography>
                                    Active Courses
                                </Typography>

                                <strong>

                                    {courseLoading
                                        ? "..."
                                        : courseCount.toLocaleString()}

                                </strong>

                            </Box>


                            <Divider />


                            {/* FEES */}

                            <Box className="summary-row">

                                <Typography>
                                    Total Fees Collected
                                </Typography>

                                <strong className="summary-green">
                                    {formattedTotalFees}
                                </strong>

                            </Box>


                            <Divider />


                            {/* ATTENDANCE */}

                            <Box className="summary-row">

                                <Typography>
                                    Today's Attendance
                                </Typography>

                                <strong className="summary-green">

                                    {attendanceLoading
                                        ? "..."
                                        : `${attendancePercentage}%`}

                                </strong>

                            </Box>


                        </Box>

                    </CardContent>

                </Card>

            </Box>

        </DashboardLayout>

    );
}


export default Dashboard;