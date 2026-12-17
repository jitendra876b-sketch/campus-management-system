import { useEffect, useState } from "react";

import {
    Add,
    Delete,
    Edit,
    Refresh,
    Search,
    AccountBalanceWallet,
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

import {
    addFee,
    deleteFee,
    getFees,
    getFeesByStatus,
    getTotalFees,
    updateFee,
} from "../../api/feeApi";

import { getStudents } from "../../api/studentApi";

import "./Fees.css";

function Fees() {
    const [fees, setFees] = useState([]);
    const [students, setStudents] = useState([]);

    const [totalFees, setTotalFees] = useState(0);

    const [loading, setLoading] = useState(false);

    const [searchText, setSearchText] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedFeeId, setSelectedFeeId] = useState(null);

    const [formData, setFormData] = useState({
        studentId: "",
        amount: "",
        status: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    /*
     * Load all fees
     */
    const loadFees = async () => {
        try {
            setLoading(true);

            const data = await getFees();

            setFees(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Failed to load fees:", error);

            setError(
                error?.response?.data?.message ||
                "Failed to load fees"
            );
        } finally {
            setLoading(false);
        }
    };


    /*
     * Load students for dropdown
     */
    const loadStudents = async () => {
        try {
            const data = await getStudents({
                page: 0,
                size: 1000,
                sortBy: "id",
                direction: "asc",
            });

            /*
             * Your student API may return either:
             *
             * 1. An array
             * 2. A paginated object with content
             */

            if (Array.isArray(data)) {
                setStudents(data);
            } else if (Array.isArray(data?.content)) {
                setStudents(data.content);
            } else {
                setStudents([]);
            }
        } catch (error) {
            console.error(
                "Failed to load students:",
                error
            );

            setError(
                "Failed to load students for the dropdown"
            );

            setStudents([]);
        }
    };


    /*
     * Load total fees
     */
    const loadTotalFees = async () => {
        try {
            const data = await getTotalFees();

            setTotalFees(Number(data) || 0);
        } catch (error) {
            console.error(
                "Failed to load total fees:",
                error
            );

            setTotalFees(0);
        }
    };


    /*
     * Load page data
     */
    useEffect(() => {
        loadFees();
        loadStudents();
        loadTotalFees();
    }, []);


    /*
     * Open Add Fee dialog
     */
    const handleOpenAddDialog = () => {
        setEditMode(false);
        setSelectedFeeId(null);

        setFormData({
            studentId: "",
            amount: "",
            status: "",
        });

        setDialogOpen(true);
    };


    /*
     * Open Edit Fee dialog
     */
    const handleOpenEditDialog = (fee) => {
        setEditMode(true);
        setSelectedFeeId(fee.id);

        /*
         * Find the student using studentName because
         * FeeResponse returns studentName.
         */
        const selectedStudent = students.find(
            (student) =>
                `${student.firstName} ${student.lastName}` ===
                fee.studentName
        );

        setFormData({
            studentId: selectedStudent?.id || "",
            amount: fee.amount || "",
            status: fee.status || "",
        });

        setDialogOpen(true);
    };


    /*
     * Close dialog
     */
    const handleCloseDialog = () => {
        setDialogOpen(false);

        setFormData({
            studentId: "",
            amount: "",
            status: "",
        });

        setSelectedFeeId(null);
        setEditMode(false);
    };


    /*
     * Handle form changes
     */
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    };


    /*
     * Save fee
     */
    const handleSubmit = async () => {
        if (
            !formData.studentId ||
            !formData.amount ||
            !formData.status
        ) {
            setError(
                "Please select a student, enter amount, and select status"
            );

            return;
        }

        const feeData = {
            studentId: Number(formData.studentId),
            amount: Number(formData.amount),
            status: formData.status,
        };

        try {
            if (editMode) {
                await updateFee(
                    selectedFeeId,
                    feeData
                );

                setSuccess(
                    "Fee updated successfully"
                );
            } else {
                await addFee(feeData);

                setSuccess(
                    "Fee added successfully"
                );
            }

            handleCloseDialog();

            await loadFees();
            await loadTotalFees();
        } catch (error) {
            console.error(
                "Failed to save fee:",
                error
            );

            setError(
                error?.response?.data?.message ||
                "Failed to save fee"
            );
        }
    };


    /*
     * Delete fee
     */
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this fee?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await deleteFee(id);

            setSuccess(
                "Fee deleted successfully"
            );

            await loadFees();
            await loadTotalFees();
        } catch (error) {
            console.error(
                "Failed to delete fee:",
                error
            );

            setError(
                error?.response?.data?.message ||
                "Failed to delete fee"
            );
        }
    };


    /*
     * Search locally
     *
     * Your backend search currently searches status only.
     * This allows searching by student name and status
     * directly on the loaded table.
     */
    const filteredFees = fees.filter((fee) => {
        const searchValue = searchText
            .toLowerCase()
            .trim();

        const studentName = (
            fee.studentName || ""
        ).toLowerCase();

        const status = (
            fee.status || ""
        ).toLowerCase();

        const matchesSearch =
            !searchValue ||
            studentName.includes(searchValue) ||
            status.includes(searchValue) ||
            String(fee.amount || "").includes(
                searchValue
            );

        const matchesStatus =
            !statusFilter ||
            status === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;
    });


    /*
     * Filter by status using backend
     */
    const handleStatusFilterChange = async (
        event
    ) => {
        const status = event.target.value;

        setStatusFilter(status);

        try {
            setLoading(true);

            if (!status) {
                await loadFees();
                return;
            }

            const data = await getFeesByStatus(status);

            setFees(
                Array.isArray(data) ? data : []
            );
        } catch (error) {
            console.error(
                "Failed to filter fees:",
                error
            );

            setError(
                "Failed to filter fees"
            );
        } finally {
            setLoading(false);
        }
    };


    /*
     * Refresh page
     */
    const handleRefresh = async () => {
        setSearchText("");
        setStatusFilter("");

        await loadFees();
        await loadStudents();
        await loadTotalFees();
    };


    return (
        <DashboardLayout>
            <Box className="fees-page">

                {/* Page Header */}

                <Box className="fees-header">

                    <Box>
                        <Typography
                            variant="h4"
                            className="fees-title"
                        >
                            Fees Management
                        </Typography>

                        <Typography
                            className="fees-subtitle"
                        >
                            Manage student fee records and payments
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleOpenAddDialog}
                        className="add-fee-button"
                    >
                        Add Fee
                    </Button>

                </Box>


                {/* Total Fees Card */}

                <Paper className="total-fees-card">

                    <Box className="total-fees-icon">
                        <AccountBalanceWallet />
                    </Box>

                    <Box>
                        <Typography className="total-fees-label">
                            Total Fees
                        </Typography>

                        <Typography className="total-fees-value">
                            ₹ {totalFees.toLocaleString()}
                        </Typography>
                    </Box>

                </Paper>


                {/* Filters */}

                <Paper className="fees-filters">

                    <TextField
                        fullWidth
                        label="Search Fees"
                        placeholder="Search by student, status or amount"
                        value={searchText}
                        onChange={(event) =>
                            setSearchText(
                                event.target.value
                            )
                        }
                        InputProps={{
                            startAdornment: <Search />,
                        }}
                    />

                    <FormControl
                        className="status-filter"
                    >
                        <InputLabel>
                            Status
                        </InputLabel>

                        <Select
                            value={statusFilter}
                            label="Status"
                            onChange={
                                handleStatusFilterChange
                            }
                        >
                            <MenuItem value="">
                                All Status
                            </MenuItem>

                            <MenuItem value="PAID">
                                Paid
                            </MenuItem>

                            <MenuItem value="PENDING">
                                Pending
                            </MenuItem>

                            <MenuItem value="PARTIAL">
                                Partial
                            </MenuItem>
                        </Select>
                    </FormControl>

                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={handleRefresh}
                    >
                        Refresh
                    </Button>

                </Paper>


                {/* Fees Table */}

                <Paper className="fees-table-container">

                    <Box className="fees-table-header">

                        <Typography
                            variant="h6"
                        >
                            Fee Records
                        </Typography>

                        <Typography
                            className="fees-count"
                        >
                            {filteredFees.length} Record(s)
                        </Typography>

                    </Box>


                    {loading ? (
                        <Typography
                            className="fees-message"
                        >
                            Loading fees...
                        </Typography>
                    ) : filteredFees.length === 0 ? (
                        <Typography
                            className="fees-message"
                        >
                            No fee records found
                        </Typography>
                    ) : (
                        <Box className="fees-table-wrapper">

                            <table className="fees-table">

                                <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Student Name</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                                </thead>

                                <tbody>

                                {filteredFees.map(
                                    (fee) => (
                                        <tr
                                            key={fee.id}
                                        >
                                            <td>
                                                {fee.id}
                                            </td>

                                            <td>
                                                {fee.studentName}
                                            </td>

                                            <td>
                                                ₹{" "}
                                                {Number(
                                                    fee.amount || 0
                                                ).toLocaleString()}
                                            </td>

                                            <td>
                                                    <span
                                                        className={`fee-status ${(
                                                            fee.status || ""
                                                        ).toLowerCase()}`}
                                                    >
                                                        {fee.status}
                                                    </span>
                                            </td>

                                            <td>
                                                <IconButton
                                                    onClick={() =>
                                                        handleOpenEditDialog(
                                                            fee
                                                        )
                                                    }
                                                >
                                                    <Edit />
                                                </IconButton>

                                                <IconButton
                                                    onClick={() =>
                                                        handleDelete(
                                                            fee.id
                                                        )
                                                    }
                                                >
                                                    <Delete />
                                                </IconButton>
                                            </td>
                                        </tr>
                                    )
                                )}

                                </tbody>

                            </table>

                        </Box>
                    )}

                </Paper>


                {/* Add / Edit Dialog */}

                <Dialog
                    open={dialogOpen}
                    onClose={handleCloseDialog}
                    fullWidth
                    maxWidth="sm"
                >

                    <DialogTitle>
                        {editMode
                            ? "Edit Fee"
                            : "Add New Fee"}
                    </DialogTitle>

                    <DialogContent>

                        <Box className="fee-form">

                            <FormControl
                                fullWidth
                                margin="normal"
                            >
                                <InputLabel>
                                    Student
                                </InputLabel>

                                <Select
                                    name="studentId"
                                    value={
                                        formData.studentId
                                    }
                                    label="Student"
                                    onChange={
                                        handleChange
                                    }
                                >
                                    {students.map(
                                        (student) => (
                                            <MenuItem
                                                key={
                                                    student.id
                                                }
                                                value={
                                                    student.id
                                                }
                                            >
                                                {student.firstName}{" "}
                                                {student.lastName}
                                            </MenuItem>
                                        )
                                    )}
                                </Select>
                            </FormControl>


                            <TextField
                                fullWidth
                                margin="normal"
                                name="amount"
                                label="Amount"
                                type="number"
                                value={
                                    formData.amount
                                }
                                onChange={
                                    handleChange
                                }
                                inputProps={{
                                    min: 0.01,
                                    step: 0.01,
                                }}
                            />


                            <FormControl
                                fullWidth
                                margin="normal"
                            >
                                <InputLabel>
                                    Payment Status
                                </InputLabel>

                                <Select
                                    name="status"
                                    value={
                                        formData.status
                                    }
                                    label="Payment Status"
                                    onChange={
                                        handleChange
                                    }
                                >
                                    <MenuItem value="PAID">
                                        Paid
                                    </MenuItem>

                                    <MenuItem value="PENDING">
                                        Pending
                                    </MenuItem>

                                    <MenuItem value="PARTIAL">
                                        Partial
                                    </MenuItem>
                                </Select>
                            </FormControl>

                        </Box>

                    </DialogContent>


                    <DialogActions>

                        <Button
                            onClick={
                                handleCloseDialog
                            }
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            onClick={
                                handleSubmit
                            }
                        >
                            {editMode
                                ? "Update Fee"
                                : "Save Fee"}
                        </Button>

                    </DialogActions>

                </Dialog>


                {/* Error Message */}

                <Snackbar
                    open={Boolean(error)}
                    autoHideDuration={5000}
                    onClose={() => setError("")}
                >
                    <Alert
                        severity="error"
                        onClose={() => setError("")}
                    >
                        {error}
                    </Alert>
                </Snackbar>


                {/* Success Message */}

                <Snackbar
                    open={Boolean(success)}
                    autoHideDuration={4000}
                    onClose={() => setSuccess("")}
                >
                    <Alert
                        severity="success"
                        onClose={() => setSuccess("")}
                    >
                        {success}
                    </Alert>
                </Snackbar>

            </Box>
        </DashboardLayout>
    );
}

export default Fees;