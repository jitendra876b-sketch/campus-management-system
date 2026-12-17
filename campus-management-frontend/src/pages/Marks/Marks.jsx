import { useEffect, useState } from "react";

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
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import {
    addMarks,
    deleteMarks,
    getAllMarks,
    searchMarks,
} from "../../api/marksApi";

import { getStudents } from "../../api/studentApi";
import { getTeachers } from "../../api/teacherApi";
import { getAllCourses } from "../../api/courseApi";
import { getAllExams } from "../../api/examApi";

import "./Marks.css";


function Marks() {

    const [marks, setMarks] = useState([]);

    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [exams, setExams] = useState([]);

    const [loading, setLoading] = useState(false);

    const [searchKeyword, setSearchKeyword] = useState("");

    const [openForm, setOpenForm] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        studentId: "",
        teacherId: "",
        courseId: "",
        examId: "",
        marksObtained: "",
        maximumMarks: "",
    });


    /*
     * Load all marks
     */
    const loadMarks = async () => {

        try {

            setLoading(true);

            const data = await getAllMarks();

            setMarks(data);

        } catch (err) {

            console.error(
                "Failed to load marks:",
                err
            );

            setError("Failed to load marks");

        } finally {

            setLoading(false);

        }
    };


    /*
     * Load students
     */
    const loadStudents = async () => {

        try {

            const data = await getStudents({
                page: 0,
                size: 1000,
            });

            /*
             * Your student API may return
             * either an array or paginated object.
             */

            if (Array.isArray(data)) {

                setStudents(data);

            } else if (data?.content) {

                setStudents(data.content);

            } else {

                setStudents([]);

            }

        } catch (err) {

            console.error(
                "Failed to load students:",
                err
            );

            setStudents([]);

        }
    };


    /*
     * Load teachers
     */
    const loadTeachers = async () => {

        try {

            const data = await getTeachers();

            if (Array.isArray(data)) {

                setTeachers(data);

            } else if (data?.content) {

                setTeachers(data.content);

            } else {

                setTeachers([]);

            }

        } catch (err) {

            console.error(
                "Failed to load teachers:",
                err
            );

            setTeachers([]);

        }
    };


    /*
     * Load courses
     */
    const loadCourses = async () => {

        try {

            const data = await getAllCourses();

            setCourses(
                Array.isArray(data)
                    ? data
                    : data?.content || []
            );

        } catch (err) {

            console.error(
                "Failed to load courses:",
                err
            );

            setCourses([]);

        }
    };


    /*
     * Load exams
     */
    const loadExams = async () => {

        try {

            const data = await getAllExams();

            setExams(
                Array.isArray(data)
                    ? data
                    : data?.content || []
            );

        } catch (err) {

            console.error(
                "Failed to load exams:",
                err
            );

            setExams([]);

        }
    };


    /*
     * Load all dropdown data
     */
    useEffect(() => {

        loadMarks();

        loadStudents();

        loadTeachers();

        loadCourses();

        loadExams();

    }, []);


    /*
     * Handle form changes
     */
    const handleChange = (event) => {

        const {
            name,
            value,
        } = event.target;

        setFormData({
            ...formData,
            [name]: value,
        });
    };


    /*
     * Add marks
     */
    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            const obtained =
                Number(formData.marksObtained);

            const maximum =
                Number(formData.maximumMarks);

            if (obtained > maximum) {

                setError(
                    "Marks Obtained cannot be greater than Maximum Marks"
                );

                return;
            }

            await addMarks({
                studentId:
                    Number(formData.studentId),

                teacherId:
                    Number(formData.teacherId),

                courseId:
                    Number(formData.courseId),

                examId:
                    Number(formData.examId),

                marksObtained:
                obtained,

                maximumMarks:
                maximum,
            });


            setMessage(
                "Marks added successfully"
            );


            setFormData({
                studentId: "",
                teacherId: "",
                courseId: "",
                examId: "",
                marksObtained: "",
                maximumMarks: "",
            });


            setOpenForm(false);

            loadMarks();

        } catch (err) {

            console.error(
                "Failed to add marks:",
                err
            );

            setError(
                err?.response?.data?.message ||
                "Failed to add marks"
            );

        }
    };


    /*
     * Delete marks
     */
    const handleDelete = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete these marks?"
            );

        if (!confirmed) {
            return;
        }

        try {

            await deleteMarks(id);

            setMessage(
                "Marks deleted successfully"
            );

            loadMarks();

        } catch (err) {

            console.error(
                "Failed to delete marks:",
                err
            );

            setError(
                "Failed to delete marks"
            );

        }
    };


    /*
     * Search marks
     */
    const handleSearch = async () => {

        try {

            if (
                searchKeyword.trim() === ""
            ) {

                loadMarks();

                return;
            }

            const data =
                await searchMarks(
                    searchKeyword
                );

            setMarks(data);

        } catch (err) {

            console.error(
                "Failed to search marks:",
                err
            );

            setError(
                "Failed to search marks"
            );

        }
    };


    return (

        <DashboardLayout>

            <Box className="marks-page">

                {/* Page Header */}

                <Box className="marks-header">

                    <Box>

                        <Typography
                            variant="h4"
                            className="marks-title"
                        >
                            Marks Management
                        </Typography>

                        <Typography
                            className="marks-subtitle"
                        >
                            Manage student examination marks
                        </Typography>

                    </Box>


                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        className="add-marks-button"
                        onClick={() =>
                            setOpenForm(!openForm)
                        }
                    >
                        Add Marks
                    </Button>

                </Box>


                {/* Add Marks Form */}

                {openForm && (

                    <Paper
                        className="marks-form"
                        elevation={0}
                    >

                        <Typography
                            variant="h6"
                            className="form-title"
                        >
                            Add Student Marks
                        </Typography>


                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            className="marks-form-grid"
                        >

                            {/* Student */}

                            <FormControl fullWidth>

                                <InputLabel>
                                    Student
                                </InputLabel>

                                <Select
                                    name="studentId"
                                    value={formData.studentId}
                                    label="Student"
                                    onChange={handleChange}
                                    required
                                >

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


                            {/* Teacher */}

                            <FormControl fullWidth>

                                <InputLabel>
                                    Teacher
                                </InputLabel>

                                <Select
                                    name="teacherId"
                                    value={formData.teacherId}
                                    label="Teacher"
                                    onChange={handleChange}
                                    required
                                >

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


                            {/* Course */}

                            <FormControl fullWidth>

                                <InputLabel>
                                    Course
                                </InputLabel>

                                <Select
                                    name="courseId"
                                    value={formData.courseId}
                                    label="Course"
                                    onChange={handleChange}
                                    required
                                >

                                    {courses.map(
                                        (course) => (

                                            <MenuItem
                                                key={course.id}
                                                value={course.id}
                                            >
                                                {course.courseName}
                                                {" ("}
                                                {course.courseCode}
                                                {")"}
                                            </MenuItem>

                                        )
                                    )}

                                </Select>

                            </FormControl>


                            {/* Exam */}

                            <FormControl fullWidth>

                                <InputLabel>
                                    Exam
                                </InputLabel>

                                <Select
                                    name="examId"
                                    value={formData.examId}
                                    label="Exam"
                                    onChange={handleChange}
                                    required
                                >

                                    {exams.map(
                                        (exam) => (

                                            <MenuItem
                                                key={exam.id}
                                                value={exam.id}
                                            >
                                                {exam.examName}
                                            </MenuItem>

                                        )
                                    )}

                                </Select>

                            </FormControl>


                            {/* Marks Obtained */}

                            <TextField
                                label="Marks Obtained"
                                name="marksObtained"
                                type="number"
                                value={formData.marksObtained}
                                onChange={handleChange}
                                required
                                fullWidth
                                inputProps={{
                                    min: 0,
                                }}
                            />


                            {/* Maximum Marks */}

                            <TextField
                                label="Maximum Marks"
                                name="maximumMarks"
                                type="number"
                                value={formData.maximumMarks}
                                onChange={handleChange}
                                required
                                fullWidth
                                inputProps={{
                                    min: 1,
                                }}
                            />


                            <Box className="marks-form-actions">

                                <Button
                                    type="button"
                                    variant="outlined"
                                    onClick={() =>
                                        setOpenForm(false)
                                    }
                                >
                                    Cancel
                                </Button>


                                <Button
                                    type="submit"
                                    variant="contained"
                                    className="save-marks-button"
                                >
                                    Save Marks
                                </Button>

                            </Box>

                        </Box>

                    </Paper>

                )}


                {/* Search */}

                <Paper
                    className="marks-search-box"
                    elevation={0}
                >

                    <TextField
                        label="Search by Exam Name"
                        value={searchKeyword}
                        onChange={(event) =>
                            setSearchKeyword(
                                event.target.value
                            )
                        }
                        onKeyDown={(event) => {

                            if (
                                event.key === "Enter"
                            ) {

                                handleSearch();

                            }

                        }}
                        fullWidth
                    />


                    <Button
                        variant="contained"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>


                    <Button
                        variant="outlined"
                        onClick={() => {

                            setSearchKeyword("");

                            loadMarks();

                        }}
                    >
                        Reset
                    </Button>

                </Paper>


                {/* Marks Table */}

                <Paper
                    className="marks-table-container"
                    elevation={0}
                >

                    {loading ? (

                        <Box className="marks-loading">

                            <CircularProgress />

                        </Box>

                    ) : (

                        <Box
                            component="table"
                            className="marks-table"
                        >

                            <thead>

                            <tr>

                                <th>Student</th>
                                <th>Teacher</th>
                                <th>Course</th>
                                <th>Exam</th>
                                <th>Obtained</th>
                                <th>Maximum</th>
                                <th>Percentage</th>
                                <th>Action</th>

                            </tr>

                            </thead>


                            <tbody>

                            {marks.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="no-data"
                                    >
                                        No marks found
                                    </td>

                                </tr>

                            ) : (

                                marks.map(
                                    (mark) => (

                                        <tr
                                            key={mark.id}
                                        >

                                            <td>
                                                {mark.studentName}
                                            </td>

                                            <td>
                                                {mark.teacherName}
                                            </td>

                                            <td>
                                                {mark.courseName}
                                            </td>

                                            <td>
                                                {mark.examName}
                                            </td>

                                            <td>
                                                {mark.marksObtained}
                                            </td>

                                            <td>
                                                {mark.maximumMarks}
                                            </td>

                                            <td>
                                                {Number(
                                                    mark.percentage
                                                ).toFixed(2)}
                                                %
                                            </td>

                                            <td>

                                                <Button
                                                    size="small"
                                                    color="error"
                                                    startIcon={
                                                        <DeleteIcon />
                                                    }
                                                    onClick={() =>
                                                        handleDelete(
                                                            mark.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </Button>

                                            </td>

                                        </tr>

                                    )
                                )

                            )}

                            </tbody>

                        </Box>

                    )}

                </Paper>


                {/* Success Message */}

                <Snackbar
                    open={message !== ""}
                    autoHideDuration={3000}
                    onClose={() =>
                        setMessage("")
                    }
                >

                    <Alert
                        severity="success"
                        onClose={() =>
                            setMessage("")
                        }
                    >
                        {message}
                    </Alert>

                </Snackbar>


                {/* Error Message */}

                <Snackbar
                    open={error !== ""}
                    autoHideDuration={4000}
                    onClose={() =>
                        setError("")
                    }
                >

                    <Alert
                        severity="error"
                        onClose={() =>
                            setError("")
                        }
                    >
                        {error}
                    </Alert>

                </Snackbar>

            </Box>

        </DashboardLayout>

    );
}


export default Marks;