import { useEffect, useState } from "react";

import axiosClient from "../../api/axiosClient";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";

import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
    Typography,
} from "@mui/material";

import "./Teachers.css";


const emptyTeacher = {
    firstName: "",
    lastName: "",
    email: "",
    employeeId: "",
    password: "",
    phone: "",
    department: "",
    designation: "",
};


function Teachers() {

    const [teachers, setTeachers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [searchKeyword, setSearchKeyword] =
        useState("");

    const [departmentFilter, setDepartmentFilter] =
        useState("");

    const [designationFilter, setDesignationFilter] =
        useState("");

    const [openDialog, setOpenDialog] =
        useState(false);

    const [editingTeacher, setEditingTeacher] =
        useState(null);

    const [teacherForm, setTeacherForm] =
        useState({ ...emptyTeacher });


    // =========================================
    // LOAD TEACHERS
    // =========================================

    const loadTeachers = async () => {

        try {

            setLoading(true);

            setError("");

            const response =
                await axiosClient.get(
                    "/api/admin/teachers"
                );

            setTeachers(response.data);

        } catch (err) {

            console.error(
                "Unable to load teachers:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to load teachers"
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        loadTeachers();

    }, []);


    // =========================================
    // SEARCH
    // =========================================

    const handleSearch = async () => {

        try {

            setLoading(true);

            setError("");

            const keyword =
                searchKeyword.trim();


            if (!keyword) {

                await loadTeachers();

                return;
            }


            const response =
                await axiosClient.get(
                    "/api/admin/teachers/search",
                    {
                        params: {
                            keyword: keyword
                        }
                    }
                );


            setTeachers(response.data);

        } catch (err) {

            console.error(
                "Search error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to search teachers"
            );

        } finally {

            setLoading(false);

        }
    };


    // =========================================
    // FILTER
    // =========================================

    const handleFilter = async () => {

        try {

            setLoading(true);

            setError("");

            let response;


            if (
                departmentFilter &&
                designationFilter
            ) {

                response =
                    await axiosClient.get(
                        "/api/admin/teachers/filter",
                        {
                            params: {
                                department:
                                departmentFilter,

                                designation:
                                designationFilter
                            }
                        }
                    );

            } else if (departmentFilter) {

                response =
                    await axiosClient.get(
                        "/api/admin/teachers/filter/department",
                        {
                            params: {
                                department:
                                departmentFilter
                            }
                        }
                    );

            } else if (designationFilter) {

                response =
                    await axiosClient.get(
                        "/api/admin/teachers/filter/designation",
                        {
                            params: {
                                designation:
                                designationFilter
                            }
                        }
                    );

            } else {

                await loadTeachers();

                return;
            }


            setTeachers(response.data);

        } catch (err) {

            console.error(
                "Filter error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Unable to filter teachers"
            );

        } finally {

            setLoading(false);

        }
    };


    // =========================================
    // CLEAR FILTERS
    // =========================================

    const clearFilters = () => {

        setSearchKeyword("");

        setDepartmentFilter("");

        setDesignationFilter("");

        loadTeachers();
    };


    // =========================================
    // ADD TEACHER
    // =========================================

    const handleAddTeacher = () => {

        setEditingTeacher(null);

        setTeacherForm({
            ...emptyTeacher
        });

        setError("");

        setOpenDialog(true);
    };


    // =========================================
    // EDIT TEACHER
    // =========================================

    const handleEditTeacher = (teacher) => {

        setEditingTeacher(teacher);


        setTeacherForm({

            firstName:
                teacher.firstName || "",

            lastName:
                teacher.lastName || "",

            email:
                teacher.email || "",

            employeeId:
                teacher.employeeId || "",

            // Never load password from backend
            password: "",

            phone:
                teacher.phone || "",

            department:
                teacher.department || "",

            designation:
                teacher.designation || "",
        });


        setError("");

        setOpenDialog(true);
    };


    // =========================================
    // CLOSE DIALOG
    // =========================================

    const handleCloseDialog = () => {

        setOpenDialog(false);

        setEditingTeacher(null);

        setTeacherForm({
            ...emptyTeacher
        });
    };


    // =========================================
    // FORM CHANGE
    // =========================================

    const handleFormChange = (event) => {

        const {
            name,
            value
        } = event.target;


        setTeacherForm((previous) => ({

            ...previous,

            [name]: value

        }));
    };


    // =========================================
    // SAVE TEACHER
    // =========================================

    const handleSaveTeacher = async (event) => {

        event.preventDefault();


        try {

            setError("");


            // Password required when adding teacher
            if (
                !editingTeacher &&
                !teacherForm.password.trim()
            ) {

                setError(
                    "Password is required for a new teacher"
                );

                return;
            }


            // Password minimum 6 characters
            if (
                teacherForm.password &&
                teacherForm.password.length < 6
            ) {

                setError(
                    "Password must be at least 6 characters"
                );

                return;
            }


            if (editingTeacher) {

                await axiosClient.put(
                    `/api/admin/teachers/${editingTeacher.id}`,
                    teacherForm
                );

            } else {

                await axiosClient.post(
                    "/api/admin/teachers",
                    teacherForm
                );
            }


            handleCloseDialog();

            await loadTeachers();


        } catch (err) {

            console.error(
                "Unable to save teacher:",
                err
            );


            setError(
                err.response?.data?.message ||
                "Unable to save teacher"
            );

        }
    };


    // =========================================
    // DELETE TEACHER
    // =========================================

    const handleDeleteTeacher =
        async (teacher) => {

            const confirmed =
                window.confirm(
                    `Are you sure you want to delete ${teacher.firstName} ${teacher.lastName}?`
                );


            if (!confirmed) {

                return;
            }


            try {

                setError("");


                await axiosClient.delete(
                    `/api/admin/teachers/${teacher.id}`
                );


                await loadTeachers();


            } catch (err) {

                console.error(
                    "Unable to delete teacher:",
                    err
                );


                setError(
                    err.response?.data?.message ||
                    "Unable to delete teacher"
                );
            }
        };


    return (

        <DashboardLayout>

            <Box className="teachers-page">


                {/* =========================================
                    HEADER
                ========================================= */}

                <Box className="teachers-header">

                    <Box>

                        <Typography
                            className="teachers-title"
                        >
                            Teachers
                        </Typography>


                        <Typography
                            className="teachers-subtitle"
                        >
                            Manage teachers and faculty members
                        </Typography>

                    </Box>


                    <Button
                        variant="contained"
                        onClick={handleAddTeacher}
                        className="add-teacher-button"
                    >
                        + Add Teacher
                    </Button>

                </Box>


                {/* =========================================
                    ERROR
                ========================================= */}

                {error && (

                    <Box className="teachers-error">

                        {error}

                    </Box>

                )}


                {/* =========================================
                    FILTERS
                ========================================= */}

                <Box className="teachers-filters">


                    <TextField
                        label="Search Teacher"
                        placeholder="Name, email or employee ID"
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
                        size="small"
                    />


                    <Button
                        variant="contained"
                        onClick={handleSearch}
                    >
                        Search
                    </Button>


                    <TextField
                        select
                        label="Department"
                        value={departmentFilter}
                        onChange={(event) =>
                            setDepartmentFilter(
                                event.target.value
                            )
                        }
                        size="small"
                        className="filter-select"
                    >

                        <MenuItem value="">
                            All Departments
                        </MenuItem>

                        <MenuItem
                            value="Computer Science"
                        >
                            Computer Science
                        </MenuItem>

                        <MenuItem
                            value="Information Technology"
                        >
                            Information Technology
                        </MenuItem>

                        <MenuItem
                            value="Electronics"
                        >
                            Electronics
                        </MenuItem>

                        <MenuItem
                            value="Mechanical"
                        >
                            Mechanical
                        </MenuItem>

                        <MenuItem
                            value="Civil"
                        >
                            Civil
                        </MenuItem>

                    </TextField>


                    <TextField
                        select
                        label="Designation"
                        value={designationFilter}
                        onChange={(event) =>
                            setDesignationFilter(
                                event.target.value
                            )
                        }
                        size="small"
                        className="filter-select"
                    >

                        <MenuItem value="">
                            All Designations
                        </MenuItem>

                        <MenuItem value="Professor">
                            Professor
                        </MenuItem>

                        <MenuItem
                            value="Associate Professor"
                        >
                            Associate Professor
                        </MenuItem>

                        <MenuItem
                            value="Assistant Professor"
                        >
                            Assistant Professor
                        </MenuItem>

                        <MenuItem value="Lecturer">
                            Lecturer
                        </MenuItem>

                    </TextField>


                    <Button
                        variant="outlined"
                        onClick={handleFilter}
                    >
                        Apply Filter
                    </Button>


                    <Button
                        variant="text"
                        onClick={clearFilters}
                    >
                        Clear
                    </Button>

                </Box>


                {/* =========================================
                    TABLE
                ========================================= */}

                <Box className="teachers-table-container">


                    {loading ? (

                        <Typography
                            className="teachers-loading"
                        >
                            Loading teachers...
                        </Typography>

                    ) : (

                        <table className="teachers-table">

                            <thead>

                            <tr>

                                <th>ID</th>
                                <th>Name</th>
                                <th>Employee ID</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Actions</th>

                            </tr>

                            </thead>


                            <tbody>

                            {teachers.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="8"
                                        className="no-teachers"
                                    >
                                        No teachers found
                                    </td>

                                </tr>

                            ) : (

                                teachers.map(
                                    (teacher) => (

                                        <tr
                                            key={teacher.id}
                                        >

                                            <td>
                                                {teacher.id}
                                            </td>


                                            <td>
                                                {teacher.firstName}{" "}
                                                {teacher.lastName}
                                            </td>


                                            <td>
                                                {teacher.employeeId}
                                            </td>


                                            <td>
                                                {teacher.email}
                                            </td>


                                            <td>
                                                {teacher.phone}
                                            </td>


                                            <td>
                                                {teacher.department}
                                            </td>


                                            <td>
                                                {teacher.designation}
                                            </td>


                                            <td className="teacher-actions">

                                                <Button
                                                    size="small"
                                                    variant="outlined"
                                                    onClick={() =>
                                                        handleEditTeacher(
                                                            teacher
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </Button>


                                                <Button
                                                    size="small"
                                                    variant="outlined"
                                                    color="error"
                                                    onClick={() =>
                                                        handleDeleteTeacher(
                                                            teacher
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

                        </table>

                    )}

                </Box>


                {/* =========================================
                    ADD / EDIT DIALOG
                ========================================= */}

                <Dialog
                    open={openDialog}
                    onClose={handleCloseDialog}
                    fullWidth
                    maxWidth="sm"
                >

                    <form
                        onSubmit={handleSaveTeacher}
                    >


                        <DialogTitle>

                            {editingTeacher
                                ? "Edit Teacher"
                                : "Add Teacher"}

                        </DialogTitle>


                        <DialogContent>

                            <Box className="teacher-form">


                                {/* FIRST NAME */}

                                <TextField
                                    label="First Name"
                                    name="firstName"
                                    value={
                                        teacherForm.firstName
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                />


                                {/* LAST NAME */}

                                <TextField
                                    label="Last Name"
                                    name="lastName"
                                    value={
                                        teacherForm.lastName
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                />


                                {/* EMAIL */}

                                <TextField
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={
                                        teacherForm.email
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                />


                                {/* EMPLOYEE ID */}

                                <TextField
                                    label="Employee ID"
                                    name="employeeId"
                                    value={
                                        teacherForm.employeeId
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                />


                                {/* PASSWORD */}

                                <TextField
                                    label={
                                        editingTeacher
                                            ? "New Password (Optional)"
                                            : "Password"
                                    }
                                    name="password"
                                    type="password"
                                    value={
                                        teacherForm.password
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required={
                                        !editingTeacher
                                    }
                                    helperText={
                                        editingTeacher
                                            ? "Leave empty to keep the current password"
                                            : "Minimum 6 characters"
                                    }
                                    fullWidth
                                />


                                {/* PHONE */}

                                <TextField
                                    label="Phone"
                                    name="phone"
                                    value={
                                        teacherForm.phone
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    inputProps={{
                                        maxLength: 10
                                    }}
                                    required
                                    fullWidth
                                />


                                {/* DEPARTMENT */}

                                <TextField
                                    select
                                    label="Department"
                                    name="department"
                                    value={
                                        teacherForm.department
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                >

                                    <MenuItem
                                        value="Computer Science"
                                    >
                                        Computer Science
                                    </MenuItem>


                                    <MenuItem
                                        value="Information Technology"
                                    >
                                        Information Technology
                                    </MenuItem>


                                    <MenuItem
                                        value="Electronics"
                                    >
                                        Electronics
                                    </MenuItem>


                                    <MenuItem
                                        value="Mechanical"
                                    >
                                        Mechanical
                                    </MenuItem>


                                    <MenuItem
                                        value="Civil"
                                    >
                                        Civil
                                    </MenuItem>

                                </TextField>


                                {/* DESIGNATION */}

                                <TextField
                                    select
                                    label="Designation"
                                    name="designation"
                                    value={
                                        teacherForm.designation
                                    }
                                    onChange={
                                        handleFormChange
                                    }
                                    required
                                    fullWidth
                                >

                                    <MenuItem
                                        value="Professor"
                                    >
                                        Professor
                                    </MenuItem>


                                    <MenuItem
                                        value="Associate Professor"
                                    >
                                        Associate Professor
                                    </MenuItem>


                                    <MenuItem
                                        value="Assistant Professor"
                                    >
                                        Assistant Professor
                                    </MenuItem>


                                    <MenuItem
                                        value="Lecturer"
                                    >
                                        Lecturer
                                    </MenuItem>

                                </TextField>

                            </Box>

                        </DialogContent>


                        <DialogActions>


                            <Button
                                onClick={handleCloseDialog}
                            >
                                Cancel
                            </Button>


                            <Button
                                type="submit"
                                variant="contained"
                            >

                                {editingTeacher
                                    ? "Update Teacher"
                                    : "Save Teacher"}

                            </Button>


                        </DialogActions>

                    </form>

                </Dialog>


            </Box>

        </DashboardLayout>

    );
}


export default Teachers;