import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import Login from "../pages/Login/Login";

import Dashboard from "../pages/Dashboard/Dashboard";
import Students from "../pages/Students/Students";
import Teachers from "../pages/Teachers/Teachers";
import Courses from "../pages/Courses/Courses";
import Attendance from "../pages/Attendance/Attendance";
import Marks from "../pages/Marks/Marks";
import Fees from "../pages/Fees/Fees";
import Examinations from "../pages/Examinations/Examinations";
import Timetable from "../pages/Timetable/Timetable";

import TeacherClasses from "../pages/TeacherClasses/TeacherClasses";
import TeacherClassStudents from "../pages/TeacherClassStudents/TeacherClassStudents";
import TeacherAttendance from "../pages/TeacherAttendance/TeacherAttendance";

// ================= TEACHER PORTAL =================

import TeacherDashboard from "../pages/TeacherDashboard/TeacherDashboard";
import TeacherLeave from "../pages/TeacherLeave/TeacherLeave";
import TeacherAnswerSheets from "../pages/TeacherAnswerSheets/TeacherAnswerSheets";


function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                {/* ================= LOGIN ================= */}

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* ================= ADMIN DASHBOARD ================= */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                {/* ================= ADMIN MODULES ================= */}

                <Route
                    path="/students"
                    element={<Students />}
                />

                <Route
                    path="/teachers"
                    element={<Teachers />}
                />

                <Route
                    path="/courses"
                    element={<Courses />}
                />

                <Route
                    path="/attendance"
                    element={<Attendance />}
                />

                <Route
                    path="/examinations"
                    element={<Examinations />}
                />

                <Route
                    path="/marks"
                    element={<Marks />}
                />

                <Route
                    path="/fees"
                    element={<Fees />}
                />

                <Route
                    path="/timetable"
                    element={<Timetable />}
                />


                {/* ================= TEACHER DASHBOARD ================= */}

                <Route
                    path="/teacher-dashboard"
                    element={<TeacherDashboard />}
                />

                <Route
                    path="/teacher/dashboard"
                    element={<TeacherDashboard />}
                />


                {/* ================= TEACHER CLASSES ================= */}

                <Route
                    path="/teacher/classes"
                    element={<TeacherClasses />}
                />

                <Route
                    path="/teacher/classes/:classId"
                    element={<TeacherClassStudents />}
                />


                {/* ================= TEACHER ATTENDANCE ================= */}

                <Route
                    path="/teacher/attendance"
                    element={<TeacherAttendance />}
                />


                {/* ================= TEACHER LEAVE ================= */}

                <Route
                    path="/teacher/leave"
                    element={<TeacherLeave />}
                />


                {/* ================= TEACHER ANSWER SHEETS ================= */}

                <Route
                    path="/teacher/answer-sheets"
                    element={<TeacherAnswerSheets />}
                />


                {/* ================= DEFAULT ================= */}

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />


                {/* ================= UNKNOWN URL ================= */}

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;