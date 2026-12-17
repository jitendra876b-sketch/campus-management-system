import { useEffect, useState } from "react";

import {
    Add,
    Close,
    Delete,
    Edit,
    Email,
    Groups,
    People,
    Person,
    Phone,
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
    FormControl,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    Select,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import {
    addStudent,
    deleteStudent,
    getStudents,
    getStudentsByDepartment,
    getStudentsByDepartmentAndSemester,
    getStudentsBySemester,
    searchStudents,
    updateStudent,
} from "../../api/studentApi";

import "./Students.css";


const initialForm = {
    firstName: "",
    lastName: "",
    email: "",
    enrollmentNumber: "",
    phone: "",
    department: "",
    semester: "",
};


const departments = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Mechanical",
    "Civil",
    "Commerce",
];


function Students() {

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [page, setPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);

    const [totalStudents, setTotalStudents] = useState(0);

    const pageSize = 10;


    const [searchKeyword, setSearchKeyword] = useState("");

    const [department, setDepartment] = useState("");

    const [semester, setSemester] = useState("");


    const [dialogOpen, setDialogOpen] = useState(false);

    const [editingStudent, setEditingStudent] = useState(null);

    const [form, setForm] = useState(initialForm);

    const [formErrors, setFormErrors] = useState({});


    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

    const [studentToDelete, setStudentToDelete] = useState(null);

    const [deleting, setDeleting] = useState(false);


    const [notification, setNotification] = useState({
        open: false,
        message: "",
        severity: "success",
    });


    /* =========================================
       NOTIFICATION
    ========================================== */

    const showNotification = (
        message,
        severity = "success"
    ) => {

        setNotification({
            open: true,
            message: message || "Something went wrong.",
            severity,
        });
    };


    const closeNotification = () => {

        setNotification((previous) => ({
            ...previous,
            open: false,
        }));
    };


    /* =========================================
       GET ERROR MESSAGE
    ========================================== */

    const getErrorMessage = (error) => {

        console.error(
            "========== API ERROR =========="
        );

        console.error(
            "Full error:",
            error
        );

        console.error(
            "Message:",
            error?.message
        );

        console.error(
            "Status:",
            error?.response?.status
        );

        console.error(
            "Response:",
            error?.response?.data
        );

        console.error(
            "URL:",
            error?.config?.url
        );

        console.error(
            "Method:",
            error?.config?.method
        );

        console.error(
            "================================"
        );


        /*
         * No HTTP response means the browser
         * could not communicate with backend.
         */

        if (!error?.response) {

            if (error?.request) {

                return (
                    "Cannot connect to the server. " +
                    "Make sure Spring Boot is running on " +
                    "http://localhost:8080."
                );
            }

            return (
                error?.message ||
                "Unable to connect to the server."
            );
        }


        const status =
            error.response.status;

        const data =
            error.response.data;


        /*
         * 401
         */

        if (status === 401) {

            return (
                "Your login session has expired. " +
                "Please login again."
            );
        }


        /*
         * 403
         */

        if (status === 403) {

            return (
                "Access denied. " +
                "You need ADMIN permission to manage students."
            );
        }


        /*
         * 400
         */

        if (status === 400) {

            if (
                data &&
                typeof data === "object" &&
                data.errors &&
                typeof data.errors === "object"
            ) {

                const validationMessages =
                    Object.entries(data.errors)
                        .map(
                            ([field, message]) =>
                                `${field}: ${message}`
                        )
                        .join(", ");

                if (validationMessages) {

                    return validationMessages;
                }
            }


            if (data?.message) {

                return data.message;
            }


            if (data?.error) {

                return data.error;
            }


            if (typeof data === "string") {

                return data;
            }


            return (
                "Invalid student information. " +
                "Please check all fields."
            );
        }


        /*
         * 409
         */

        if (status === 409) {

            return (
                data?.message ||
                "A student with this information already exists."
            );
        }


        /*
         * Other server errors
         */

        if (data?.message) {

            return data.message;
        }


        if (data?.error) {

            return data.error;
        }


        if (typeof data === "string") {

            return data;
        }


        return (
            `Server returned error ${status}.`
        );
    };


    /* =========================================
       LOAD STUDENTS
    ========================================== */

    const loadStudents = async () => {

        setLoading(true);

        try {

            /*
             * SEARCH
             */

            if (searchKeyword.trim()) {

                const data =
                    await searchStudents(
                        searchKeyword.trim()
                    );

                const result =
                    Array.isArray(data)
                        ? data
                        : [];

                setStudents(result);

                setTotalStudents(
                    result.length
                );

                setTotalPages(1);

                return;
            }


            /*
             * DEPARTMENT + SEMESTER
             */

            if (
                department &&
                semester
            ) {

                const data =
                    await getStudentsByDepartmentAndSemester(
                        department,
                        Number(semester)
                    );

                const result =
                    Array.isArray(data)
                        ? data
                        : [];

                setStudents(result);

                setTotalStudents(
                    result.length
                );

                setTotalPages(1);

                return;
            }


            /*
             * DEPARTMENT
             */

            if (department) {

                const data =
                    await getStudentsByDepartment(
                        department
                    );

                const result =
                    Array.isArray(data)
                        ? data
                        : [];

                setStudents(result);

                setTotalStudents(
                    result.length
                );

                setTotalPages(1);

                return;
            }


            /*
             * SEMESTER
             */

            if (semester) {

                const data =
                    await getStudentsBySemester(
                        Number(semester)
                    );

                const result =
                    Array.isArray(data)
                        ? data
                        : [];

                setStudents(result);

                setTotalStudents(
                    result.length
                );

                setTotalPages(1);

                return;
            }


            /*
             * NORMAL PAGINATION
             */

            const data =
                await getStudents({
                    page,
                    size: pageSize,
                    sortBy: "id",
                    direction: "asc",
                });


            const result =
                Array.isArray(data?.content)
                    ? data.content
                    : [];


            setStudents(result);

            setTotalPages(
                Number(
                    data?.totalPages ?? 0
                )
            );

            setTotalStudents(
                Number(
                    data?.totalElements ?? 0
                )
            );

        } catch (error) {

            console.error(
                "Failed to load students:",
                error
            );

            setStudents([]);

            setTotalStudents(0);

            setTotalPages(0);

            showNotification(
                getErrorMessage(error),
                "error"
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {

        loadStudents();

    }, [
        page,
        searchKeyword,
        department,
        semester,
    ]);


    /* =========================================
       FORM CHANGE
    ========================================== */

    const handleFormChange = (event) => {

        const {
            name,
            value,
        } = event.target;


        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));


        setFormErrors((previous) => ({
            ...previous,
            [name]: "",
        }));
    };


    /* =========================================
       VALIDATE FORM
    ========================================== */

    const validateForm = () => {

        const errors = {};


        if (!form.firstName.trim()) {

            errors.firstName =
                "First name is required";
        }


        if (!form.lastName.trim()) {

            errors.lastName =
                "Last name is required";
        }


        if (!form.email.trim()) {

            errors.email =
                "Email is required";

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                form.email.trim()
            )
        ) {

            errors.email =
                "Enter a valid email";
        }


        if (!form.enrollmentNumber.trim()) {

            errors.enrollmentNumber =
                "Enrollment number is required";
        }


        if (!form.phone.trim()) {

            errors.phone =
                "Phone number is required";

        } else if (
            !/^[0-9]{10}$/.test(
                form.phone
            )
        ) {

            errors.phone =
                "Phone must contain exactly 10 digits";
        }


        if (!form.department.trim()) {

            errors.department =
                "Department is required";
        }


        if (!form.semester) {

            errors.semester =
                "Semester is required";

        } else {

            const semesterNumber =
                Number(form.semester);


            if (
                semesterNumber < 1 ||
                semesterNumber > 8
            ) {

                errors.semester =
                    "Semester must be between 1 and 8";
            }
        }


        setFormErrors(errors);

        return (
            Object.keys(errors).length === 0
        );
    };


    /* =========================================
       ADD STUDENT
    ========================================== */

    const handleAddStudent = () => {

        setEditingStudent(null);

        setForm({
            ...initialForm,
        });

        setFormErrors({});

        setDialogOpen(true);
    };


    /* =========================================
       EDIT STUDENT
    ========================================== */

    const handleEditStudent = (student) => {

        setEditingStudent(student);

        setForm({
            firstName:
                student.firstName ?? "",

            lastName:
                student.lastName ?? "",

            email:
                student.email ?? "",

            enrollmentNumber:
                student.enrollmentNumber ?? "",

            phone:
                student.phone ?? "",

            department:
                student.department ?? "",

            semester:
                student.semester !== null &&
                student.semester !== undefined
                    ? String(student.semester)
                    : "",
        });

        setFormErrors({});

        setDialogOpen(true);
    };


    /* =========================================
       SAVE STUDENT
    ========================================== */

    const handleSubmit = async () => {

        /*
         * Prevent double click.
         */

        if (saving) {
            return;
        }


        if (!validateForm()) {
            return;
        }


        const payload = {
            firstName:
                form.firstName.trim(),

            lastName:
                form.lastName.trim(),

            email:
                form.email.trim(),

            enrollmentNumber:
                form.enrollmentNumber.trim(),

            phone:
                form.phone.trim(),

            department:
                form.department.trim(),

            semester:
                Number(form.semester),
        };


        console.log(
            "Sending student payload:",
            payload
        );


        setSaving(true);


        try {

            let response;


            /*
             * UPDATE
             */

            if (editingStudent) {

                response =
                    await updateStudent(
                        editingStudent.id,
                        payload
                    );


                console.log(
                    "Update student response:",
                    response
                );


                showNotification(
                    "Student updated successfully.",
                    "success"
                );

            }


            /*
             * ADD
             */

            else {

                response =
                    await addStudent(
                        payload
                    );


                console.log(
                    "Add student response:",
                    response
                );


                showNotification(
                    "Student added successfully.",
                    "success"
                );
            }


            /*
             * Close dialog only after
             * successful backend response.
             */

            setDialogOpen(false);

            setEditingStudent(null);

            setForm({
                ...initialForm,
            });

            setFormErrors({});

            setPage(0);


            /*
             * Refresh student list.
             */

            await loadStudents();

        } catch (error) {

            const message =
                getErrorMessage(error);


            showNotification(
                message,
                "error"
            );

        } finally {

            setSaving(false);
        }
    };


    /* =========================================
       DELETE
    ========================================== */

    const handleDeleteClick = (student) => {

        setStudentToDelete(student);

        setDeleteDialogOpen(true);
    };


    const handleDeleteStudent = async () => {

        if (
            !studentToDelete ||
            deleting
        ) {

            return;
        }


        setDeleting(true);


        try {

            await deleteStudent(
                studentToDelete.id
            );


            showNotification(
                "Student deleted successfully.",
                "success"
            );


            setDeleteDialogOpen(false);

            setStudentToDelete(null);


            await loadStudents();

        } catch (error) {

            showNotification(
                getErrorMessage(error),
                "error"
            );

        } finally {

            setDeleting(false);
        }
    };


    /* =========================================
       CLEAR FILTERS
    ========================================== */

    const handleClearFilters = () => {

        setSearchKeyword("");

        setDepartment("");

        setSemester("");

        setPage(0);
    };


    /* =========================================
       PAGINATION
    ========================================== */

    const handlePageChange = (newPage) => {

        setPage(newPage);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };


    /* =========================================
       CLOSE FORM
    ========================================== */

    const handleCloseDialog = () => {

        if (saving) {
            return;
        }


        setDialogOpen(false);

        setEditingStudent(null);

        setForm({
            ...initialForm,
        });

        setFormErrors({});
    };


    return (

        <DashboardLayout>

            {/* =====================================
                HEADER
            ====================================== */}

            <Box className="students-header">

                <Box>

                    <Typography className="students-title">
                        Students Management
                    </Typography>

                    <Typography className="students-subtitle">
                        Manage students, enrollment,
                        departments and academic information.
                    </Typography>

                </Box>


                <Button
                    variant="contained"
                    startIcon={<Add />}
                    className="add-student-button"
                    onClick={handleAddStudent}
                >
                    Add Student
                </Button>

            </Box>


            {/* =====================================
                TOTAL STUDENTS
            ====================================== */}

            <Box className="student-mini-stat">

                <Box className="student-mini-stat-icon">
                    <Groups />
                </Box>

                <Box>

                    <Typography>
                        Total Students
                    </Typography>

                    <strong>
                        {totalStudents.toLocaleString()}
                    </strong>

                </Box>

            </Box>


            {/* =====================================
                FILTERS
            ====================================== */}

            <Box className="student-filter-card">

                <Box className="student-search">

                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search by name, email or enrollment number..."
                        value={searchKeyword}
                        onChange={(event) => {

                            setSearchKeyword(
                                event.target.value
                            );

                            setPage(0);
                        }}

                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                </Box>


                <FormControl
                    size="small"
                    className="student-filter"
                >

                    <InputLabel>
                        Department
                    </InputLabel>

                    <Select
                        value={department}
                        label="Department"
                        onChange={(event) => {

                            setDepartment(
                                event.target.value
                            );

                            setPage(0);
                        }}
                    >

                        <MenuItem value="">
                            All Departments
                        </MenuItem>

                        {departments.map(
                            (item) => (

                                <MenuItem
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </MenuItem>

                            )
                        )}

                    </Select>

                </FormControl>


                <FormControl
                    size="small"
                    className="student-filter"
                >

                    <InputLabel>
                        Semester
                    </InputLabel>

                    <Select
                        value={semester}
                        label="Semester"
                        onChange={(event) => {

                            setSemester(
                                event.target.value
                            );

                            setPage(0);
                        }}
                    >

                        <MenuItem value="">
                            All Semesters
                        </MenuItem>

                        {Array.from(
                            { length: 8 },
                            (_, index) => (

                                <MenuItem
                                    key={index + 1}
                                    value={String(index + 1)}
                                >
                                    Semester {index + 1}
                                </MenuItem>

                            )
                        )}

                    </Select>

                </FormControl>


                {(searchKeyword ||
                    department ||
                    semester) && (

                    <Button
                        className="clear-filter-button"
                        onClick={handleClearFilters}
                    >
                        Clear
                    </Button>

                )}

            </Box>


            {/* =====================================
                STUDENT TABLE
            ====================================== */}

            <Box className="students-table-card">

                <Box className="students-table-header">

                    <Box>

                        <Typography className="table-title">
                            All Students
                        </Typography>

                        <Typography className="table-subtitle">
                            {totalStudents} student
                            {totalStudents === 1
                                ? ""
                                : "s"} found
                        </Typography>

                    </Box>

                </Box>


                {loading ? (

                    <Box className="students-loading">

                        <CircularProgress />

                        <Typography>
                            Loading students...
                        </Typography>

                    </Box>

                ) : students.length === 0 ? (

                    <Box className="students-empty">

                        <Box className="empty-icon">
                            <People />
                        </Box>

                        <Typography className="empty-title">
                            No students found
                        </Typography>

                        <Typography className="empty-description">
                            There are no students matching
                            your current search or filters.
                        </Typography>

                        <Button
                            variant="contained"
                            startIcon={<Add />}
                            onClick={handleAddStudent}
                            className="empty-add-button"
                        >
                            Add Student
                        </Button>

                    </Box>

                ) : (

                    <Box className="students-table-wrapper">

                        <table className="students-table">

                            <thead>

                            <tr>

                                <th>
                                    Student
                                </th>

                                <th>
                                    Enrollment
                                </th>

                                <th>
                                    Email
                                </th>

                                <th>
                                    Department
                                </th>

                                <th>
                                    Semester
                                </th>

                                <th>
                                    Phone
                                </th>

                                <th>
                                    Actions
                                </th>

                            </tr>

                            </thead>


                            <tbody>

                            {students.map(
                                (student) => (

                                    <tr
                                        key={
                                            student.id
                                        }
                                    >

                                        <td>

                                            <Box className="student-name-cell">

                                                <Box className="student-avatar">

                                                    {student.firstName
                                                            ?.charAt(0)
                                                            ?.toUpperCase() ||
                                                        "S"}

                                                </Box>

                                                <Box>

                                                    <Typography className="student-name">

                                                        {student.firstName}{" "}
                                                        {student.lastName}

                                                    </Typography>

                                                    <Typography className="student-id">

                                                        ID #{student.id}

                                                    </Typography>

                                                </Box>

                                            </Box>

                                        </td>


                                        <td>

                                                <span className="enrollment-badge">

                                                    {
                                                        student.enrollmentNumber
                                                    }

                                                </span>

                                        </td>


                                        <td>

                                            <Box className="email-cell">

                                                <Email />

                                                <span>
                                                        {
                                                            student.email
                                                        }
                                                    </span>

                                            </Box>

                                        </td>


                                        <td>

                                                <span className="department-badge">

                                                    {
                                                        student.department
                                                    }

                                                </span>

                                        </td>


                                        <td>

                                                <span className="semester-badge">

                                                    Sem{" "}
                                                    {
                                                        student.semester
                                                    }

                                                </span>

                                        </td>


                                        <td>

                                            <Box className="phone-cell">

                                                <Phone />

                                                <span>
                                                        {
                                                            student.phone
                                                        }
                                                    </span>

                                            </Box>

                                        </td>


                                        <td>

                                            <Box className="student-actions">

                                                <IconButton
                                                    className="edit-action"
                                                    onClick={() =>
                                                        handleEditStudent(
                                                            student
                                                        )
                                                    }
                                                    title="Edit student"
                                                >
                                                    <Edit />
                                                </IconButton>


                                                <IconButton
                                                    className="delete-action"
                                                    onClick={() =>
                                                        handleDeleteClick(
                                                            student
                                                        )
                                                    }
                                                    title="Delete student"
                                                >
                                                    <Delete />
                                                </IconButton>

                                            </Box>

                                        </td>

                                    </tr>

                                )
                            )}

                            </tbody>

                        </table>

                    </Box>

                )}


                {/* =================================
                    PAGINATION
                ================================== */}

                {!loading &&
                    students.length > 0 &&
                    totalPages > 1 &&
                    !searchKeyword &&
                    !department &&
                    !semester && (

                        <Box className="students-pagination">

                            <Button
                                disabled={page === 0}
                                onClick={() =>
                                    handlePageChange(
                                        page - 1
                                    )
                                }
                            >
                                Previous
                            </Button>


                            <Box className="page-numbers">

                                {Array.from(
                                    {
                                        length: totalPages,
                                    },
                                    (_, index) => (

                                        <Button
                                            key={index}
                                            className={
                                                page === index
                                                    ? "active-page"
                                                    : ""
                                            }
                                            onClick={() =>
                                                handlePageChange(
                                                    index
                                                )
                                            }
                                        >
                                            {index + 1}
                                        </Button>

                                    )
                                )}

                            </Box>


                            <Button
                                disabled={
                                    page >=
                                    totalPages - 1
                                }
                                onClick={() =>
                                    handlePageChange(
                                        page + 1
                                    )
                                }
                            >
                                Next
                            </Button>

                        </Box>

                    )}

            </Box>


            {/* =====================================
                ADD / EDIT STUDENT DIALOG
            ====================================== */}

            <Dialog
                open={dialogOpen}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="md"
                className="student-dialog"
            >

                <DialogTitle>

                    <Box className="dialog-title-row">

                        <Box>

                            <Typography className="dialog-title">

                                {editingStudent
                                    ? "Edit Student"
                                    : "Add New Student"}

                            </Typography>

                            <Typography className="dialog-subtitle">

                                {editingStudent
                                    ? "Update student information"
                                    : "Enter the student's details below"}

                            </Typography>

                        </Box>


                        <IconButton
                            onClick={handleCloseDialog}
                            disabled={saving}
                        >
                            <Close />
                        </IconButton>

                    </Box>

                </DialogTitle>


                <DialogContent dividers>

                    <Box className="student-form">

                        {/* PERSONAL */}

                        <Box className="form-section-title">

                            <Person />

                            <Typography>
                                Personal Information
                            </Typography>

                        </Box>


                        <Box className="student-form-grid">

                            <TextField
                                name="firstName"
                                label="First Name"
                                placeholder="Enter first name"
                                value={form.firstName}
                                onChange={
                                    handleFormChange
                                }
                                error={
                                    Boolean(
                                        formErrors.firstName
                                    )
                                }
                                helperText={
                                    formErrors.firstName
                                }
                                fullWidth
                                disabled={saving}
                            />


                            <TextField
                                name="lastName"
                                label="Last Name"
                                placeholder="Enter last name"
                                value={form.lastName}
                                onChange={
                                    handleFormChange
                                }
                                error={
                                    Boolean(
                                        formErrors.lastName
                                    )
                                }
                                helperText={
                                    formErrors.lastName
                                }
                                fullWidth
                                disabled={saving}
                            />


                            <TextField
                                name="email"
                                label="Email"
                                placeholder="student@example.com"
                                type="email"
                                value={form.email}
                                onChange={
                                    handleFormChange
                                }
                                error={
                                    Boolean(
                                        formErrors.email
                                    )
                                }
                                helperText={
                                    formErrors.email
                                }
                                fullWidth
                                disabled={saving}
                            />


                            <TextField
                                name="enrollmentNumber"
                                label="Enrollment Number"
                                placeholder="e.g. CMS2026001"
                                value={
                                    form.enrollmentNumber
                                }
                                onChange={
                                    handleFormChange
                                }
                                error={
                                    Boolean(
                                        formErrors.enrollmentNumber
                                    )
                                }
                                helperText={
                                    formErrors.enrollmentNumber
                                }
                                fullWidth
                                disabled={saving}
                            />


                            <TextField
                                name="phone"
                                label="Phone Number"
                                placeholder="10 digit phone number"
                                value={form.phone}
                                onChange={(event) => {

                                    const value =
                                        event.target.value
                                            .replace(
                                                /\D/g,
                                                ""
                                            )
                                            .slice(
                                                0,
                                                10
                                            );


                                    setForm(
                                        (previous) => ({
                                            ...previous,
                                            phone: value,
                                        })
                                    );


                                    setFormErrors(
                                        (previous) => ({
                                            ...previous,
                                            phone: "",
                                        })
                                    );

                                }}
                                error={
                                    Boolean(
                                        formErrors.phone
                                    )
                                }
                                helperText={
                                    formErrors.phone
                                }
                                fullWidth
                                disabled={saving}
                            />

                        </Box>


                        {/* ACADEMIC */}

                        <Box className="form-section-title academic-title">

                            <Groups />

                            <Typography>
                                Academic Information
                            </Typography>

                        </Box>


                        <Box className="student-form-grid">

                            <FormControl
                                fullWidth
                                error={
                                    Boolean(
                                        formErrors.department
                                    )
                                }
                                disabled={saving}
                            >

                                <InputLabel>
                                    Department
                                </InputLabel>

                                <Select
                                    name="department"
                                    value={
                                        form.department
                                    }
                                    label="Department"
                                    onChange={
                                        handleFormChange
                                    }
                                >

                                    {departments.map(
                                        (item) => (

                                            <MenuItem
                                                key={item}
                                                value={item}
                                            >
                                                {item}
                                            </MenuItem>

                                        )
                                    )}

                                </Select>


                                {formErrors.department && (

                                    <Typography className="field-error">

                                        {
                                            formErrors.department
                                        }

                                    </Typography>

                                )}

                            </FormControl>


                            <FormControl
                                fullWidth
                                error={
                                    Boolean(
                                        formErrors.semester
                                    )
                                }
                                disabled={saving}
                            >

                                <InputLabel>
                                    Semester
                                </InputLabel>

                                <Select
                                    name="semester"
                                    value={
                                        form.semester
                                    }
                                    label="Semester"
                                    onChange={
                                        handleFormChange
                                    }
                                >

                                    {Array.from(
                                        {
                                            length: 8,
                                        },
                                        (_, index) => (

                                            <MenuItem
                                                key={
                                                    index + 1
                                                }
                                                value={
                                                    String(
                                                        index + 1
                                                    )
                                                }
                                            >
                                                Semester{" "}
                                                {index + 1}
                                            </MenuItem>

                                        )
                                    )}

                                </Select>


                                {formErrors.semester && (

                                    <Typography className="field-error">

                                        {
                                            formErrors.semester
                                        }

                                    </Typography>

                                )}

                            </FormControl>

                        </Box>

                    </Box>

                </DialogContent>


                <DialogActions className="student-dialog-actions">

                    <Button
                        onClick={handleCloseDialog}
                        className="cancel-button"
                        disabled={saving}
                    >
                        Cancel
                    </Button>


                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        className="save-student-button"
                        disabled={saving}
                        startIcon={
                            saving
                                ? (
                                    <CircularProgress
                                        size={18}
                                        color="inherit"
                                    />
                                )
                                : null
                        }
                    >

                        {saving
                            ? (
                                editingStudent
                                    ? "Updating..."
                                    : "Adding..."
                            )
                            : (
                                editingStudent
                                    ? "Update Student"
                                    : "Add Student"
                            )}

                    </Button>

                </DialogActions>

            </Dialog>


            {/* =====================================
                DELETE CONFIRMATION
            ====================================== */}

            <Dialog
                open={deleteDialogOpen}
                onClose={() => {

                    if (!deleting) {
                        setDeleteDialogOpen(false);
                    }

                }}
                maxWidth="xs"
                fullWidth
            >

                <DialogTitle>
                    Delete Student?
                </DialogTitle>


                <DialogContent>

                    <Typography className="delete-message">

                        Are you sure you want to delete{" "}

                        <strong>
                            {studentToDelete?.firstName}{" "}
                            {studentToDelete?.lastName}
                        </strong>

                        ?

                        <br />

                        This action cannot be undone.

                    </Typography>

                </DialogContent>


                <DialogActions>

                    <Button
                        onClick={() =>
                            setDeleteDialogOpen(false)
                        }
                        disabled={deleting}
                    >
                        Cancel
                    </Button>


                    <Button
                        color="error"
                        variant="contained"
                        onClick={
                            handleDeleteStudent
                        }
                        disabled={deleting}
                        startIcon={
                            deleting
                                ? (
                                    <CircularProgress
                                        size={18}
                                        color="inherit"
                                    />
                                )
                                : <Delete />
                        }
                    >

                        {deleting
                            ? "Deleting..."
                            : "Delete"}

                    </Button>

                </DialogActions>

            </Dialog>


            {/* =====================================
                NOTIFICATION
            ====================================== */}

            <Snackbar
                open={notification.open}
                autoHideDuration={6000}
                onClose={closeNotification}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                }}
            >

                <Alert
                    severity={
                        notification.severity
                    }
                    onClose={
                        closeNotification
                    }
                    variant="filled"
                    sx={{
                        minWidth: "320px",
                        maxWidth: "520px",
                    }}
                >
                    {notification.message}
                </Alert>

            </Snackbar>

        </DashboardLayout>
    );
}


export default Students;