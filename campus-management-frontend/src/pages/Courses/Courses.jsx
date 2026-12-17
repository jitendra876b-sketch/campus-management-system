import { useEffect, useState } from "react";

import {
    Add,
    Delete,
    Edit,
    Refresh,
    Search,
} from "@mui/icons-material";

import {
    Alert,
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    IconButton,
    InputLabel,
    MenuItem,
    Paper,
    Select,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";
import axiosClient from "../../api/axiosClient";

import "./Courses.css";

const initialForm = {
    courseCode: "",
    courseName: "",
    credits: "",
    department: "",
};

function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    const [searchKeyword, setSearchKeyword] = useState("");

    const [departmentFilter, setDepartmentFilter] = useState("");
    const [creditsFilter, setCreditsFilter] = useState("");

    const [openDialog, setOpenDialog] = useState(false);
    const [editingCourse, setEditingCourse] = useState(null);

    const [formData, setFormData] = useState(initialForm);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // ================= LOAD COURSES =================

    const fetchCourses = async () => {
        try {
            setLoading(true);

            const response = await axiosClient.get(
                "/api/admin/courses"
            );

            setCourses(response.data);
        } catch (err) {
            console.error("Error loading courses:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load courses"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    // ================= SEARCH =================

    const handleSearch = async (value) => {
        setSearchKeyword(value);

        if (!value.trim()) {
            fetchCourses();
            return;
        }

        try {
            setLoading(true);

            const response = await axiosClient.get(
                "/api/admin/courses/search",
                {
                    params: {
                        keyword: value,
                    },
                }
            );

            setCourses(response.data);
        } catch (err) {
            console.error("Search error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to search courses"
            );
        } finally {
            setLoading(false);
        }
    };

    // ================= FILTERS =================

    const handleFilters = async (
        department,
        credits
    ) => {
        try {
            setLoading(true);

            let response;

            if (department && credits) {
                response = await axiosClient.get(
                    "/api/admin/courses/filter",
                    {
                        params: {
                            department,
                            credits,
                        },
                    }
                );
            } else if (department) {
                response = await axiosClient.get(
                    "/api/admin/courses/filter/department",
                    {
                        params: {
                            department,
                        },
                    }
                );
            } else if (credits) {
                response = await axiosClient.get(
                    "/api/admin/courses/filter/credits",
                    {
                        params: {
                            credits,
                        },
                    }
                );
            } else {
                response = await axiosClient.get(
                    "/api/admin/courses"
                );
            }

            setCourses(response.data);
        } catch (err) {
            console.error("Filter error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to filter courses"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDepartmentFilter = (value) => {
        setDepartmentFilter(value);
        setSearchKeyword("");

        handleFilters(value, creditsFilter);
    };

    const handleCreditsFilter = (value) => {
        setCreditsFilter(value);
        setSearchKeyword("");

        handleFilters(departmentFilter, value);
    };

    const handleResetFilters = () => {
        setSearchKeyword("");
        setDepartmentFilter("");
        setCreditsFilter("");

        fetchCourses();
    };

    // ================= ADD DIALOG =================

    const handleAdd = () => {
        setEditingCourse(null);
        setFormData(initialForm);
        setOpenDialog(true);
    };

    // ================= EDIT DIALOG =================

    const handleEdit = (course) => {
        setEditingCourse(course);

        setFormData({
            courseCode: course.courseCode || "",
            courseName: course.courseName || "",
            credits: course.credits || "",
            department: course.department || "",
        });

        setOpenDialog(true);
    };

    // ================= FORM CHANGE =================

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // ================= SAVE COURSE =================

    const handleSave = async () => {
        if (
            !formData.courseCode.trim() ||
            !formData.courseName.trim() ||
            !formData.credits ||
            !formData.department.trim()
        ) {
            setError("Please fill in all fields");
            return;
        }

        const payload = {
            courseCode: formData.courseCode.trim(),
            courseName: formData.courseName.trim(),
            credits: Number(formData.credits),
            department: formData.department.trim(),
        };

        try {
            if (editingCourse) {
                await axiosClient.put(
                    `/api/admin/courses/${editingCourse.id}`,
                    payload
                );

                setSuccess("Course updated successfully");
            } else {
                await axiosClient.post(
                    "/api/admin/courses",
                    payload
                );

                setSuccess("Course added successfully");
            }

            setOpenDialog(false);
            setEditingCourse(null);
            setFormData(initialForm);

            fetchCourses();
        } catch (err) {
            console.error("Save course error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to save course"
            );
        }
    };

    // ================= DELETE COURSE =================

    const handleDelete = async (course) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${course.courseName}"?`
        );

        if (!confirmed) {
            return;
        }

        try {
            await axiosClient.delete(
                `/api/admin/courses/${course.id}`
            );

            setSuccess("Course deleted successfully");

            fetchCourses();
        } catch (err) {
            console.error("Delete course error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete course"
            );
        }
    };

    return (
        <DashboardLayout>
            <Box className="courses-page">

                {/* HEADER */}

                <Box className="courses-header">

                    <Box>
                        <Typography className="courses-title">
                            Course Management
                        </Typography>

                        <Typography className="courses-subtitle">
                            Manage courses, departments, and credits
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleAdd}
                        className="add-course-button"
                    >
                        Add Course
                    </Button>

                </Box>

                {/* FILTERS */}

                <Paper className="courses-filter-card">

                    <Box className="courses-filters">

                        <TextField
                            label="Search Course"
                            value={searchKeyword}
                            onChange={(event) =>
                                handleSearch(event.target.value)
                            }
                            InputProps={{
                                startAdornment: <Search />
                            }}
                            className="course-search"
                        />

                        <FormControl className="course-filter">
                            <InputLabel>
                                Department
                            </InputLabel>

                            <Select
                                value={departmentFilter}
                                label="Department"
                                onChange={(event) =>
                                    handleDepartmentFilter(
                                        event.target.value
                                    )
                                }
                            >
                                <MenuItem value="">
                                    All Departments
                                </MenuItem>

                                <MenuItem value="Computer Science">
                                    Computer Science
                                </MenuItem>

                                <MenuItem value="Information Technology">
                                    Information Technology
                                </MenuItem>

                                <MenuItem value="Electronics">
                                    Electronics
                                </MenuItem>

                                <MenuItem value="Mechanical">
                                    Mechanical
                                </MenuItem>

                                <MenuItem value="Civil">
                                    Civil
                                </MenuItem>
                            </Select>
                        </FormControl>

                        <FormControl className="course-filter">
                            <InputLabel>
                                Credits
                            </InputLabel>

                            <Select
                                value={creditsFilter}
                                label="Credits"
                                onChange={(event) =>
                                    handleCreditsFilter(
                                        event.target.value
                                    )
                                }
                            >
                                <MenuItem value="">
                                    All Credits
                                </MenuItem>

                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                                    .map((credit) => (
                                        <MenuItem
                                            key={credit}
                                            value={credit}
                                        >
                                            {credit} Credits
                                        </MenuItem>
                                    ))}
                            </Select>
                        </FormControl>

                        <Button
                            variant="outlined"
                            startIcon={<Refresh />}
                            onClick={handleResetFilters}
                            className="reset-course-button"
                        >
                            Reset
                        </Button>

                    </Box>

                </Paper>

                {/* TABLE */}

                <Paper className="courses-table-card">

                    <Box className="courses-table-header">
                        <Typography className="courses-table-title">
                            All Courses
                        </Typography>

                        <Typography className="courses-count">
                            {courses.length} Course
                            {courses.length !== 1 ? "s" : ""}
                        </Typography>
                    </Box>

                    {loading ? (
                        <Typography className="courses-message">
                            Loading courses...
                        </Typography>
                    ) : courses.length === 0 ? (
                        <Typography className="courses-message">
                            No courses found
                        </Typography>
                    ) : (
                        <Box className="courses-table-wrapper">

                            <table className="courses-table">

                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Department</th>
                                    <th>Credits</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>

                                <tbody>
                                {courses.map((course) => (
                                    <tr key={course.id}>

                                        <td>
                                            {course.id}
                                        </td>

                                        <td>
                                                <span className="course-code">
                                                    {course.courseCode}
                                                </span>
                                        </td>

                                        <td>
                                            {course.courseName}
                                        </td>

                                        <td>
                                            {course.department}
                                        </td>

                                        <td>
                                                <span className="course-credits">
                                                    {course.credits}
                                                </span>
                                        </td>

                                        <td>

                                            <IconButton
                                                onClick={() =>
                                                    handleEdit(course)
                                                }
                                                className="edit-course-button"
                                            >
                                                <Edit />
                                            </IconButton>

                                            <IconButton
                                                onClick={() =>
                                                    handleDelete(course)
                                                }
                                                className="delete-course-button"
                                            >
                                                <Delete />
                                            </IconButton>

                                        </td>

                                    </tr>
                                ))}
                                </tbody>

                            </table>

                        </Box>
                    )}

                </Paper>

                {/* ADD / EDIT DIALOG */}

                <Dialog
                    open={openDialog}
                    onClose={() =>
                        setOpenDialog(false)
                    }
                    fullWidth
                    maxWidth="sm"
                >

                    <DialogTitle>
                        {editingCourse
                            ? "Edit Course"
                            : "Add New Course"}
                    </DialogTitle>

                    <DialogContent>

                        <Box className="course-form">

                            <TextField
                                label="Course Code"
                                name="courseCode"
                                value={formData.courseCode}
                                onChange={handleChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Course Name"
                                name="courseName"
                                value={formData.courseName}
                                onChange={handleChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Credits"
                                name="credits"
                                type="number"
                                value={formData.credits}
                                onChange={handleChange}
                                fullWidth
                                required
                                inputProps={{
                                    min: 1,
                                    max: 10,
                                }}
                            />

                        </Box>

                    </DialogContent>

                    <DialogActions>

                        <Button
                            onClick={() =>
                                setOpenDialog(false)
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            onClick={handleSave}
                        >
                            {editingCourse
                                ? "Update Course"
                                : "Save Course"}
                        </Button>

                    </DialogActions>

                </Dialog>

                {/* SUCCESS MESSAGE */}

                <Snackbar
                    open={Boolean(success)}
                    autoHideDuration={3000}
                    onClose={() => setSuccess("")}
                >
                    <Alert
                        severity="success"
                        onClose={() => setSuccess("")}
                    >
                        {success}
                    </Alert>
                </Snackbar>

                {/* ERROR MESSAGE */}

                <Snackbar
                    open={Boolean(error)}
                    autoHideDuration={4000}
                    onClose={() => setError("")}
                >
                    <Alert
                        severity="error"
                        onClose={() => setError("")}
                    >
                        {error}
                    </Alert>
                </Snackbar>

            </Box>
        </DashboardLayout>
    );
}

export default Courses;