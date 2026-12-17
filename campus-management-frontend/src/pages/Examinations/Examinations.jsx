import { useEffect, useState } from "react";

import {
    Add,
    Close,
    Delete,
    Edit,
    Search,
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
    IconButton,
    MenuItem,
    Paper,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import {
    createExam,
    deleteExam,
    getAllExams,
    updateExam,
} from "../../api/examApi";

import { getAllCourses } from "../../api/courseApi";

import "./Examinations.css";

function Examinations() {
    const [exams, setExams] = useState([]);
    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editingExam, setEditingExam] = useState(null);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        examName: "",
        examDate: "",
        courseId: "",
    });

    // ================= LOAD DATA =================

    const loadData = async () => {
        try {
            setLoading(true);

            const [examData, courseData] = await Promise.all([
                getAllExams(),
                getAllCourses(),
            ]);

            setExams(examData || []);
            setCourses(courseData || []);

        } catch (err) {
            console.error("Failed to load examinations:", err);

            setError(
                err?.response?.data?.message ||
                "Failed to load examination data"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);


    // ================= SEARCH =================

    const filteredExams = exams.filter((exam) => {
        const keyword = search.toLowerCase();

        return (
            exam.examName?.toLowerCase().includes(keyword) ||
            exam.courseName?.toLowerCase().includes(keyword) ||
            exam.examDate?.toLowerCase().includes(keyword)
        );
    });


    // ================= OPEN ADD DIALOG =================

    const handleAdd = () => {
        setEditingExam(null);

        setFormData({
            examName: "",
            examDate: "",
            courseId: "",
        });

        setDialogOpen(true);
    };


    // ================= OPEN EDIT DIALOG =================

    const handleEdit = (exam) => {
        setEditingExam(exam);

        const matchedCourse = courses.find(
            (course) => course.courseName === exam.courseName
        );

        setFormData({
            examName: exam.examName || "",
            examDate: exam.examDate || "",
            courseId: matchedCourse?.id || "",
        });

        setDialogOpen(true);
    };


    // ================= CLOSE DIALOG =================

    const handleCloseDialog = () => {
        if (saving) return;

        setDialogOpen(false);
        setEditingExam(null);

        setFormData({
            examName: "",
            examDate: "",
            courseId: "",
        });
    };


    // ================= FORM CHANGE =================

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };


    // ================= SAVE EXAM =================

    const handleSave = async () => {
        if (
            !formData.examName.trim() ||
            !formData.examDate ||
            !formData.courseId
        ) {
            setError("Please fill in all fields.");
            return;
        }

        try {
            setSaving(true);

            const payload = {
                examName: formData.examName.trim(),
                examDate: formData.examDate,
                courseId: Number(formData.courseId),
            };

            if (editingExam) {
                await updateExam(
                    editingExam.id,
                    payload
                );

                setSuccess("Exam updated successfully.");
            } else {
                await createExam(payload);

                setSuccess("Exam created successfully.");
            }

            handleCloseDialog();

            await loadData();

        } catch (err) {
            console.error("Failed to save exam:", err);

            setError(
                err?.response?.data?.message ||
                "Unable to save exam."
            );
        } finally {
            setSaving(false);
        }
    };


    // ================= DELETE EXAM =================

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this exam?"
        );

        if (!confirmed) return;

        try {
            await deleteExam(id);

            setSuccess("Exam deleted successfully.");

            await loadData();

        } catch (err) {
            console.error("Failed to delete exam:", err);

            setError(
                err?.response?.data?.message ||
                "Unable to delete exam."
            );
        }
    };


    return (
        <DashboardLayout>

            <Box className="examinations-page">

                {/* ================= HEADER ================= */}

                <Box className="examinations-header">

                    <Box>
                        <Typography
                            variant="h4"
                            className="examinations-title"
                        >
                            Examination Management
                        </Typography>

                        <Typography
                            className="examinations-subtitle"
                        >
                            Create, manage, and schedule examinations.
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleAdd}
                        className="add-exam-button"
                    >
                        Add Exam
                    </Button>

                </Box>


                {/* ================= SEARCH ================= */}

                <Paper className="examinations-toolbar">

                    <TextField
                        fullWidth
                        placeholder="Search by exam name, course, or date..."
                        value={search}
                        onChange={(event) =>
                            setSearch(event.target.value)
                        }
                        InputProps={{
                            startAdornment: <Search />,
                        }}
                    />

                </Paper>


                {/* ================= TABLE ================= */}

                <Paper className="examinations-table-card">

                    {loading ? (

                        <Box className="examinations-loading">
                            <CircularProgress />
                        </Box>

                    ) : filteredExams.length === 0 ? (

                        <Box className="examinations-empty">
                            <Typography>
                                No examinations found.
                            </Typography>
                        </Box>

                    ) : (

                        <Box className="examinations-table-wrapper">

                            <table className="examinations-table">

                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Exam Name</th>
                                    <th>Course</th>
                                    <th>Exam Date</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>

                                <tbody>

                                {filteredExams.map((exam) => (

                                    <tr key={exam.id}>

                                        <td>{exam.id}</td>

                                        <td>
                                            {exam.examName}
                                        </td>

                                        <td>
                                            {exam.courseName}
                                        </td>

                                        <td>
                                            {exam.examDate}
                                        </td>

                                        <td>

                                            <IconButton
                                                onClick={() =>
                                                    handleEdit(exam)
                                                }
                                                className="exam-edit-button"
                                            >
                                                <Edit />
                                            </IconButton>

                                            <IconButton
                                                onClick={() =>
                                                    handleDelete(exam.id)
                                                }
                                                className="exam-delete-button"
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


                {/* ================= ADD / EDIT DIALOG ================= */}

                <Dialog
                    open={dialogOpen}
                    onClose={handleCloseDialog}
                    fullWidth
                    maxWidth="sm"
                >

                    <DialogTitle>

                        {editingExam
                            ? "Edit Examination"
                            : "Add Examination"}

                        <IconButton
                            onClick={handleCloseDialog}
                            className="dialog-close-button"
                        >
                            <Close />
                        </IconButton>

                    </DialogTitle>


                    <DialogContent>

                        <Box className="exam-form">

                            <TextField
                                label="Exam Name"
                                name="examName"
                                value={formData.examName}
                                onChange={handleChange}
                                fullWidth
                                required
                            />

                            <TextField
                                label="Exam Date"
                                name="examDate"
                                type="date"
                                value={formData.examDate}
                                onChange={handleChange}
                                fullWidth
                                required
                                InputLabelProps={{
                                    shrink: true,
                                }}
                            />

                            <TextField
                                select
                                label="Course"
                                name="courseId"
                                value={formData.courseId}
                                onChange={handleChange}
                                fullWidth
                                required
                            >

                                <MenuItem value="">
                                    Select Course
                                </MenuItem>

                                {courses.map((course) => (

                                    <MenuItem
                                        key={course.id}
                                        value={course.id}
                                    >
                                        {course.courseName}
                                        {" ("}
                                        {course.courseCode}
                                        {")"}
                                    </MenuItem>

                                ))}

                            </TextField>

                        </Box>

                    </DialogContent>


                    <DialogActions>

                        <Button
                            onClick={handleCloseDialog}
                            disabled={saving}
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            onClick={handleSave}
                            disabled={saving}
                        >

                            {saving
                                ? "Saving..."
                                : editingExam
                                    ? "Update Exam"
                                    : "Save Exam"}

                        </Button>

                    </DialogActions>

                </Dialog>


                {/* ================= SUCCESS MESSAGE ================= */}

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


                {/* ================= ERROR MESSAGE ================= */}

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

export default Examinations;