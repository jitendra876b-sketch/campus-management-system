import {
    Alert,
    Box,
    Button,
    CircularProgress,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./TeacherLeave.css";


function TeacherLeave() {

    const navigate = useNavigate();

    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [reason, setReason] = useState("");
    const [leaveType, setLeaveType] = useState("");

    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");


    const handleSubmit = async (event) => {

        event.preventDefault();

        setSuccessMessage("");
        setErrorMessage("");

        const token = localStorage.getItem("token");

        if (!token) {

            setErrorMessage(
                "Login token not found. Please login again."
            );

            return;
        }


        if (new Date(toDate) < new Date(fromDate)) {

            setErrorMessage(
                "To Date cannot be earlier than From Date."
            );

            return;
        }


        setLoading(true);


        try {

            const response = await fetch(
                "http://localhost:8080/api/teacher/leaves",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        fromDate: fromDate,
                        toDate: toDate,
                        reason: reason,
                        leaveType: leaveType
                    })
                }
            );


            const data = await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to apply for leave."
                );

            }


            setSuccessMessage(
                "Leave application submitted successfully!"
            );

            setFromDate("");
            setToDate("");
            setReason("");
            setLeaveType("");


        } catch (error) {

            console.error(
                "Leave application error:",
                error
            );

            setErrorMessage(
                error.message ||
                "Something went wrong. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <Box className="teacher-leave-page">


            <div className="teacher-leave-header">

                <div>

                    <Typography
                        variant="h4"
                        className="teacher-leave-title"
                    >
                        Apply for Leave
                    </Typography>

                    <Typography
                        className="teacher-leave-subtitle"
                    >
                        Submit your leave application below.
                    </Typography>

                </div>


                <Button
                    className="teacher-leave-back-button"
                    startIcon={<ArrowBackIcon />}
                    onClick={() =>
                        navigate("/teacher/dashboard")
                    }
                >
                    Back to Dashboard
                </Button>

            </div>


            <Paper
                elevation={0}
                className="teacher-leave-form-card"
            >


                {successMessage && (

                    <Alert
                        severity="success"
                        className="teacher-leave-alert"
                    >
                        {successMessage}
                    </Alert>

                )}


                {errorMessage && (

                    <Alert
                        severity="error"
                        className="teacher-leave-alert"
                    >
                        {errorMessage}
                    </Alert>

                )}


                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    className="teacher-leave-form"
                >


                    <div className="teacher-leave-date-row">


                        <TextField
                            label="From Date"
                            type="date"
                            value={fromDate}
                            onChange={(event) =>
                                setFromDate(event.target.value)
                            }
                            required
                            fullWidth
                            InputLabelProps={{
                                shrink: true
                            }}
                        />


                        <TextField
                            label="To Date"
                            type="date"
                            value={toDate}
                            onChange={(event) =>
                                setToDate(event.target.value)
                            }
                            required
                            fullWidth
                            InputLabelProps={{
                                shrink: true
                            }}
                        />

                    </div>


                    <TextField
                        select
                        label="Leave Type"
                        value={leaveType}
                        onChange={(event) =>
                            setLeaveType(event.target.value)
                        }
                        required
                        fullWidth
                    >

                        <MenuItem value="Personal">
                            Personal Leave
                        </MenuItem>

                        <MenuItem value="Sick">
                            Sick Leave
                        </MenuItem>

                        <MenuItem value="Emergency">
                            Emergency Leave
                        </MenuItem>

                        <MenuItem value="Casual">
                            Casual Leave
                        </MenuItem>

                    </TextField>


                    <TextField
                        label="Reason"
                        value={reason}
                        onChange={(event) =>
                            setReason(event.target.value)
                        }
                        required
                        fullWidth
                        multiline
                        rows={5}
                        placeholder="Enter the reason for your leave..."
                    />


                    <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={loading}
                        className="teacher-leave-submit-button"
                        startIcon={
                            loading
                                ? <CircularProgress size={20} />
                                : <SendIcon />
                        }
                    >

                        {loading
                            ? "Submitting..."
                            : "Apply for Leave"
                        }

                    </Button>


                </Box>

            </Paper>

        </Box>

    );

}


export default TeacherLeave;