import { useEffect, useState } from "react";

import {
    Add,
    Search,
    Refresh,
    Close,
} from "@mui/icons-material";

import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
    Paper,
} from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";
import axiosClient from "../../api/axiosClient";

import "./Attendance.css";


const initialFormData = {
    studentId: "",
    teacherId: "",
    courseId: "",
    attendanceDate: new Date().toISOString().split("T")[0],
    present: true,
};


function Attendance() {

    const [attendance, setAttendance] = useState([]);
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [searchDate, setSearchDate] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [openDialog, setOpenDialog] = useState(false);

    const [formData, setFormData] =
        useState(initialFormData);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] =
        useState("success");

    const [snackbarOpen, setSnackbarOpen] =
        useState(false);


    // ================= LOAD DATA =================

    useEffect(() => {
        loadAllData();
    }, []);


    const loadAllData = async () => {

        setLoading(true);

        try {

            const [
                attendanceResponse,
                studentsResponse,
                teachersResponse,
                coursesResponse,
            ] = await Promise.all([

                axiosClient.get(
                    "/api/teacher/attendance"
                ),

                axiosClient.get(
                    "/api/admin/students"
                ),

                axiosClient.get(
                    "/api/admin/teachers"
                ),

                axiosClient.get(
                    "/api/admin/courses"
                ),

            ]);


            // ================= ATTENDANCE =================

            setAttendance(
                Array.isArray(attendanceResponse.data)
                    ? attendanceResponse.data
                    : attendanceResponse.data?.content || []
            );


            // ================= STUDENTS =================
            // Supports normal List and paginated Page response

            const studentData =
                Array.isArray(studentsResponse.data)
                    ? studentsResponse.data
                    : studentsResponse.data?.content || [];

            console.log(
                "Students loaded:",
                studentData
            );

            setStudents(studentData);


            // ================= TEACHERS =================

            const teacherData =
                Array.isArray(teachersResponse.data)
                    ? teachersResponse.data
                    : teachersResponse.data?.content || [];

            console.log(
                "Teachers loaded:",
                teacherData
            );

            setTeachers(teacherData);


            // ================= COURSES =================

            const courseData =
                Array.isArray(coursesResponse.data)
                    ? coursesResponse.data
                    : coursesResponse.data?.content || [];

            console.log(
                "Courses loaded:",
                courseData
            );

            setCourses(courseData);


        } catch (error) {

            console.error(
                "Error loading attendance:",
                error
            );

            showMessage(
                getErrorMessage(
                    error,
                    "Unable to load attendance data"
                ),
                "error"
            );

        } finally {

            setLoading(false);

        }

    };


    // ================= SHOW MESSAGE =================

    const showMessage = (
        text,
        type = "success"
    ) => {

        setMessage(text);
        setMessageType(type);
        setSnackbarOpen(true);

    };


    // ================= ERROR MESSAGE =================

    const getErrorMessage = (
        error,
        defaultMessage
    ) => {

        if (error.response?.data) {

            const data = error.response.data;

            if (typeof data === "string") {
                return data;
            }

            if (data.message) {
                return data.message;
            }

        }


        if (error.message === "Network Error") {

            return "Network Error. Please check that the Spring Boot backend is running.";

        }


        return defaultMessage;

    };


    // ================= OPEN DIALOG =================

    const handleOpenDialog = () => {

        setFormData({
            ...initialFormData,

            attendanceDate:
                new Date()
                    .toISOString()
                    .split("T")[0],
        });

        setOpenDialog(true);

    };


    // ================= CLOSE DIALOG =================

    const handleCloseDialog = () => {

        if (!saving) {
            setOpenDialog(false);
        }

    };


    // ================= FORM CHANGE =================

    const handleChange = (event) => {

        const {
            name,
            value,
        } = event.target;


        setFormData((previousData) => ({

            ...previousData,

            [name]: value,

        }));

    };


    // ================= MARK ATTENDANCE =================

    const handleSubmit = async (event) => {

        event.preventDefault();


        if (

            !formData.studentId ||

            !formData.teacherId ||

            !formData.courseId ||

            !formData.attendanceDate

        ) {

            showMessage(
                "Please fill in all required fields",
                "error"
            );

            return;

        }


        setSaving(true);


        try {

            const requestData = {

                studentId:
                    Number(formData.studentId),

                teacherId:
                    Number(formData.teacherId),

                courseId:
                    Number(formData.courseId),

                attendanceDate:
                formData.attendanceDate,

                present:
                    formData.present === true ||
                    formData.present === "true",

            };


            await axiosClient.post(

                "/api/teacher/attendance",

                requestData

            );


            showMessage(
                "Attendance marked successfully",
                "success"
            );


            setOpenDialog(false);


            setFormData({

                ...initialFormData,

                attendanceDate:
                    new Date()
                        .toISOString()
                        .split("T")[0],

            });


            await loadAllData();


        } catch (error) {

            console.error(
                "Error marking attendance:",
                error
            );


            showMessage(

                getErrorMessage(
                    error,
                    "Unable to mark attendance"
                ),

                "error"

            );


        } finally {

            setSaving(false);

        }

    };


    // ================= SEARCH BY DATE =================

    const handleSearch = async () => {

        if (!searchDate) {

            loadAllData();

            return;

        }


        setLoading(true);


        try {

            const response =
                await axiosClient.get(

                    "/api/teacher/attendance/search",

                    {
                        params: {
                            date: searchDate,
                        },
                    }

                );


            setAttendance(

                Array.isArray(response.data)
                    ? response.data
                    : response.data?.content || []

            );


        } catch (error) {

            console.error(
                "Error searching attendance:",
                error
            );


            showMessage(

                getErrorMessage(
                    error,
                    "Unable to search attendance"
                ),

                "error"

            );


        } finally {

            setLoading(false);

        }

    };


    // ================= STATUS FILTER =================

    const handleStatusFilter = async (
        event
    ) => {

        const value = event.target.value;

        setStatusFilter(value);

        setLoading(true);


        try {

            if (value === "ALL") {

                const response =
                    await axiosClient.get(
                        "/api/teacher/attendance"
                    );


                setAttendance(

                    Array.isArray(response.data)
                        ? response.data
                        : response.data?.content || []

                );


                return;

            }


            const response =
                await axiosClient.get(

                    "/api/teacher/attendance/filter/present",

                    {
                        params: {

                            present:
                                value === "PRESENT",

                        },
                    }

                );


            setAttendance(

                Array.isArray(response.data)
                    ? response.data
                    : response.data?.content || []

            );


        } catch (error) {

            console.error(
                "Error filtering attendance:",
                error
            );


            showMessage(

                getErrorMessage(
                    error,
                    "Unable to filter attendance"
                ),

                "error"

            );


        } finally {

            setLoading(false);

        }

    };


    // ================= RESET =================

    const handleReset = () => {

        setSearchDate("");
        setStatusFilter("ALL");

        loadAllData();

    };


    return (

        <DashboardLayout>

            <Box className="attendance-page">


                {/* ================= HEADER ================= */}

                <Box className="attendance-header">

                    <Box>

                        <Typography
                            variant="h4"
                            className="attendance-title"
                        >
                            Attendance Management
                        </Typography>


                        <Typography
                            className="attendance-subtitle"
                        >
                            Mark and manage student attendance
                        </Typography>

                    </Box>


                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        className="attendance-add-button"
                        onClick={handleOpenDialog}
                    >
                        Mark Attendance
                    </Button>

                </Box>


                {/* ================= FILTERS ================= */}

                <Paper className="attendance-filter-card">

                    <Box className="attendance-filters">


                        <TextField
                            label="Search by Date"
                            type="date"
                            value={searchDate}
                            onChange={(event) =>
                                setSearchDate(
                                    event.target.value
                                )
                            }
                            InputLabelProps={{
                                shrink: true,
                            }}
                            className="attendance-date-search"
                        />


                        <Button
                            variant="contained"
                            startIcon={<Search />}
                            onClick={handleSearch}
                            className="attendance-search-button"
                        >
                            Search
                        </Button>


                        <FormControl
                            className="attendance-status-filter"
                        >

                            <InputLabel>
                                Status
                            </InputLabel>


                            <Select
                                value={statusFilter}
                                label="Status"
                                onChange={handleStatusFilter}
                            >

                                <MenuItem value="ALL">
                                    All Status
                                </MenuItem>

                                <MenuItem value="PRESENT">
                                    Present
                                </MenuItem>

                                <MenuItem value="ABSENT">
                                    Absent
                                </MenuItem>

                            </Select>

                        </FormControl>


                        <Button
                            variant="outlined"
                            startIcon={<Refresh />}
                            onClick={handleReset}
                            className="attendance-reset-button"
                        >
                            Reset
                        </Button>

                    </Box>

                </Paper>


                {/* ================= TABLE ================= */}

                <Paper className="attendance-table-card">

                    {loading ? (

                        <Box className="attendance-loading">

                            <CircularProgress />

                        </Box>

                    ) : (

                        <TableContainer>

                            <Table>

                                <TableHead>

                                    <TableRow>

                                        <TableCell>
                                            ID
                                        </TableCell>

                                        <TableCell>
                                            Student
                                        </TableCell>

                                        <TableCell>
                                            Teacher
                                        </TableCell>

                                        <TableCell>
                                            Course
                                        </TableCell>

                                        <TableCell>
                                            Date
                                        </TableCell>

                                        <TableCell>
                                            Status
                                        </TableCell>

                                    </TableRow>

                                </TableHead>


                                <TableBody>

                                    {attendance.length > 0 ? (

                                        attendance.map(
                                            (item) => (

                                                <TableRow
                                                    key={item.id}
                                                >

                                                    <TableCell>
                                                        {item.id}
                                                    </TableCell>

                                                    <TableCell>
                                                        {item.studentName}
                                                    </TableCell>

                                                    <TableCell>
                                                        {item.teacherName}
                                                    </TableCell>

                                                    <TableCell>
                                                        {item.courseName}
                                                    </TableCell>

                                                    <TableCell>
                                                        {
                                                            item.attendanceDate
                                                        }
                                                    </TableCell>

                                                    <TableCell>

                                                        <span
                                                            className={
                                                                item.present
                                                                    ? "attendance-status-present"
                                                                    : "attendance-status-absent"
                                                            }
                                                        >

                                                            {
                                                                item.present
                                                                    ? "Present"
                                                                    : "Absent"
                                                            }

                                                        </span>

                                                    </TableCell>

                                                </TableRow>

                                            )
                                        )

                                    ) : (

                                        <TableRow>

                                            <TableCell
                                                colSpan={6}
                                                align="center"
                                            >
                                                No attendance records found
                                            </TableCell>

                                        </TableRow>

                                    )}

                                </TableBody>

                            </Table>

                        </TableContainer>

                    )}

                </Paper>


                {/* ================= ADD DIALOG ================= */}

                <Dialog
                    open={openDialog}
                    onClose={handleCloseDialog}
                    fullWidth
                    maxWidth="sm"
                >

                    <DialogTitle
                        className="attendance-dialog-title"
                    >

                        Mark Attendance


                        <IconButton
                            onClick={handleCloseDialog}
                            disabled={saving}
                            className="attendance-dialog-close"
                        >
                            <Close />
                        </IconButton>

                    </DialogTitle>


                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                    >

                        <DialogContent>


                            {/* ================= STUDENT ================= */}

                            <FormControl
                                fullWidth
                                margin="normal"
                                required
                            >

                                <InputLabel>
                                    Student
                                </InputLabel>


                                <Select
                                    name="studentId"
                                    value={formData.studentId}
                                    label="Student"
                                    onChange={handleChange}
                                >

                                    {students.length === 0 && (

                                        <MenuItem disabled>
                                            No students found
                                        </MenuItem>

                                    )}


                                    {students.map(
                                        (student) => (

                                            <MenuItem
                                                key={student.id}
                                                value={student.id}
                                            >

                                                {student.firstName}{" "}
                                                {student.lastName}

                                                {" - "}

                                                {student.enrollmentNumber}

                                            </MenuItem>

                                        )
                                    )}

                                </Select>

                            </FormControl>


                            {/* ================= TEACHER ================= */}

                            <FormControl
                                fullWidth
                                margin="normal"
                                required
                            >

                                <InputLabel>
                                    Teacher
                                </InputLabel>


                                <Select
                                    name="teacherId"
                                    value={formData.teacherId}
                                    label="Teacher"
                                    onChange={handleChange}
                                >

                                    {teachers.length === 0 && (

                                        <MenuItem disabled>
                                            No teachers found
                                        </MenuItem>

                                    )}


                                    {teachers.map(
                                        (teacher) => (

                                            <MenuItem
                                                key={teacher.id}
                                                value={teacher.id}
                                            >

                                                {teacher.firstName}{" "}
                                                {teacher.lastName}

                                                {" - "}

                                                {teacher.employeeId}

                                            </MenuItem>

                                        )
                                    )}

                                </Select>

                            </FormControl>


                            {/* ================= COURSE ================= */}

                            <FormControl
                                fullWidth
                                margin="normal"
                                required
                            >

                                <InputLabel>
                                    Course
                                </InputLabel>


                                <Select
                                    name="courseId"
                                    value={formData.courseId}
                                    label="Course"
                                    onChange={handleChange}
                                >

                                    {courses.length === 0 && (

                                        <MenuItem disabled>
                                            No courses found
                                        </MenuItem>

                                    )}


                                    {courses.map(
                                        (course) => (

                                            <MenuItem
                                                key={course.id}
                                                value={course.id}
                                            >

                                                {course.courseCode}

                                                {" - "}

                                                {course.courseName}

                                            </MenuItem>

                                        )
                                    )}

                                </Select>

                            </FormControl>


                            {/* ================= DATE ================= */}

                            <TextField
                                fullWidth
                                required
                                margin="normal"
                                label="Attendance Date"
                                type="date"
                                name="attendanceDate"
                                value={formData.attendanceDate}
                                onChange={handleChange}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                            />


                            {/* ================= STATUS ================= */}

                            <FormControl
                                fullWidth
                                margin="normal"
                                required
                            >

                                <InputLabel>
                                    Attendance Status
                                </InputLabel>


                                <Select
                                    name="present"
                                    value={String(formData.present)}
                                    label="Attendance Status"
                                    onChange={handleChange}
                                >

                                    <MenuItem value="true">
                                        Present
                                    </MenuItem>

                                    <MenuItem value="false">
                                        Absent
                                    </MenuItem>

                                </Select>

                            </FormControl>

                        </DialogContent>


                        <DialogActions
                            className="attendance-dialog-actions"
                        >

                            <Button
                                onClick={handleCloseDialog}
                                disabled={saving}
                            >
                                Cancel
                            </Button>


                            <Button
                                type="submit"
                                variant="contained"
                                disabled={saving}
                                className="attendance-save-button"
                            >

                                {saving
                                    ? "Saving..."
                                    : "Save Attendance"}

                            </Button>

                        </DialogActions>

                    </Box>

                </Dialog>


                {/* ================= MESSAGE ================= */}

                <Snackbar
                    open={snackbarOpen}
                    autoHideDuration={4000}
                    onClose={() =>
                        setSnackbarOpen(false)
                    }
                >

                    <Alert
                        severity={messageType}
                        variant="filled"
                        onClose={() =>
                            setSnackbarOpen(false)
                        }
                    >
                        {message}
                    </Alert>

                </Snackbar>

            </Box>

        </DashboardLayout>

    );

}


export default Attendance;