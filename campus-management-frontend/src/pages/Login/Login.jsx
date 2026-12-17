import { useState } from "react";

import {
    Box,
    Button,
    Checkbox,
    CircularProgress,
    FormControlLabel,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
} from "@mui/material";

import {
    LockOutlined,
    Person,
    Visibility,
    VisibilityOff,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { loginUser } from "../../api/authApi";

import "./Login.css";


function Login() {

    const navigate = useNavigate();

    const [username, setUsername] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [showPassword, setShowPassword] =
        useState(false);

    const [rememberMe, setRememberMe] =
        useState(false);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");


        // ================= VALIDATE USERNAME =================

        if (!username.trim()) {

            setError(
                "Please enter your username."
            );

            return;
        }


        // ================= VALIDATE PASSWORD =================

        if (!password.trim()) {

            setError(
                "Please enter your password."
            );

            return;
        }


        // ================= PREVENT MULTIPLE REQUESTS =================

        if (loading) {
            return;
        }


        setLoading(true);


        try {

            // ================= LOGIN API =================

            const response =
                await loginUser(
                    username.trim(),
                    password
                );


            console.log(
                "Login response:",
                response
            );


            // ================= CHECK TOKEN =================

            if (!response?.token) {

                throw new Error(
                    "Login successful but JWT token was not returned by the server."
                );
            }


            // ================= CLEAR OLD LOGIN DATA =================

            localStorage.removeItem("token");
            localStorage.removeItem("username");
            localStorage.removeItem("role");
            localStorage.removeItem("teacherId");

            sessionStorage.removeItem("token");
            sessionStorage.removeItem("username");
            sessionStorage.removeItem("role");
            sessionStorage.removeItem("teacherId");


            // ================= EXTRACT VALUES =================

            const userRole =
                (response.role || "").toUpperCase();

            const tokenValue =
                response.token;

            const usernameValue =
                response.username ||
                username.trim();


            // IMPORTANT: teacherId must come from response.teacherId
            // NOT response.id (which is the User ID, e.g. 5).
            const teacherIdValue =
                response.teacherId !== undefined &&
                response.teacherId !== null
                    ? response.teacherId
                    : null;


            console.log(
                "Teacher ID received:",
                teacherIdValue
            );


            // ================= SAVE TO LOCALSTORAGE ALWAYS =================
            // TeacherLeave.jsx and other pages read localStorage directly.
            // Saving here unconditionally prevents "token not found" errors.

            localStorage.setItem(
                "token",
                tokenValue
            );

            localStorage.setItem(
                "username",
                usernameValue
            );

            localStorage.setItem(
                "role",
                userRole
            );

            if (
                userRole === "TEACHER" &&
                teacherIdValue !== null
            ) {
                localStorage.setItem(
                    "teacherId",
                    String(teacherIdValue)
                );
            }


            // ================= SAVE TO SESSIONSTORAGE IF NEEDED =================
            // If "Remember me" is checked, we clear sessionStorage so old
            // session data does not shadow localStorage.
            // If unchecked, we also populate sessionStorage for compatibility.

            if (rememberMe) {

                sessionStorage.removeItem("token");
                sessionStorage.removeItem("username");
                sessionStorage.removeItem("role");
                sessionStorage.removeItem("teacherId");

            } else {

                sessionStorage.setItem(
                    "token",
                    tokenValue
                );

                sessionStorage.setItem(
                    "username",
                    usernameValue
                );

                sessionStorage.setItem(
                    "role",
                    userRole
                );

                if (
                    userRole === "TEACHER" &&
                    teacherIdValue !== null
                ) {
                    sessionStorage.setItem(
                        "teacherId",
                        String(teacherIdValue)
                    );
                }
            }


            // ================= REMOVE OLD DEMO LOGIN =================

            localStorage.removeItem(
                "demoLoggedIn"
            );

            sessionStorage.removeItem(
                "demoLoggedIn"
            );


            // ================= ROLE BASED REDIRECT =================

            if (userRole === "ADMIN") {

                navigate("/dashboard");

            } else if (userRole === "TEACHER") {

                navigate("/teacher-dashboard");

            } else {

                navigate("/dashboard");

            }


        } catch (loginError) {

            console.error(
                "Login failed:",
                loginError
            );


            let message =
                "Unable to login.";


            // ================= BACKEND ERROR =================

            if (loginError?.response) {

                const status =
                    loginError.response.status;

                const data =
                    loginError.response.data;


                if (status === 401) {

                    message =
                        "Invalid username or password.";

                } else if (status === 400) {

                    message =
                        data?.message ||
                        data?.error ||
                        "Please enter valid login information.";

                } else if (data?.message) {

                    message =
                        data.message;

                } else if (data?.error) {

                    message =
                        data.error;

                }

            }

            // ================= SERVER NOT REACHABLE =================

            else if (loginError?.request) {

                message =
                    "Cannot connect to the server. Make sure Spring Boot is running on port 8080.";

            }

            // ================= OTHER ERROR =================

            else if (loginError?.message) {

                message =
                    loginError.message;

            }


            setError(message);


        } finally {

            setLoading(false);

        }

    };


    return (

        <Box className="login-page">

            <Box className="login-decoration login-decoration-one" />

            <Box className="login-decoration login-decoration-two" />


            <Box className="login-container">


                {/* ================= LEFT SIDE ================= */}

                <Box className="login-brand">

                    <Box className="brand-header">

                        <Box className="brand-logo">
                            CMS
                        </Box>


                        <Box>

                            <Typography className="brand-name">
                                Campus Management
                            </Typography>

                            <Typography className="brand-type">
                                University ERP System
                            </Typography>

                        </Box>

                    </Box>


                    <Box className="brand-content">

                        <Typography className="brand-heading">

                            Smarter campus.

                            <br />

                            <span>
                                Better management.
                            </span>

                        </Typography>


                        <Typography className="brand-description">

                            Manage students, teachers,
                            courses, attendance,
                            examinations, marks, fees
                            and timetables from one
                            centralized platform.

                        </Typography>


                        <Box className="brand-features">

                            <Box>
                                <span>✓</span>
                                Secure campus management
                            </Box>


                            <Box>
                                <span>✓</span>
                                Simple and efficient workflow
                            </Box>


                            <Box>
                                <span>✓</span>
                                Responsive on every device
                            </Box>

                        </Box>

                    </Box>


                    <Typography className="brand-footer">

                        © 2026 Campus Management System

                    </Typography>

                </Box>


                {/* ================= RIGHT SIDE ================= */}

                <Box className="login-form-section">

                    <Box className="login-card">


                        {/* MOBILE LOGO */}

                        <Box className="mobile-brand">

                            <Box className="mobile-logo">
                                CMS
                            </Box>


                            <Typography>
                                Campus Management System
                            </Typography>

                        </Box>


                        {/* HEADING */}

                        <Box className="login-heading">

                            <Typography className="login-title">
                                Welcome back
                            </Typography>


                            <Typography className="login-subtitle">
                                Sign in to access your campus portal
                            </Typography>

                        </Box>


                        {/* ERROR MESSAGE */}

                        {error && (

                            <Box
                                sx={{
                                    marginBottom: "18px",
                                    padding: "12px 14px",
                                    borderRadius: "10px",
                                    backgroundColor: "#fff1f2",
                                    border: "1px solid #fecdd3",
                                    color: "#be123c",
                                    fontSize: "14px",
                                }}
                            >

                                {error}

                            </Box>

                        )}


                        {/* ================= LOGIN FORM ================= */}

                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            noValidate
                        >


                            {/* USERNAME */}

                            <TextField
                                label="Username"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(event) =>
                                    setUsername(
                                        event.target.value
                                    )
                                }
                                autoComplete="username"
                                className="login-input"
                                fullWidth
                                disabled={loading}
                                slotProps={{
                                    input: {
                                        startAdornment: (

                                            <InputAdornment position="start">

                                                <Person />

                                            </InputAdornment>

                                        ),
                                    },
                                }}
                            />


                            {/* PASSWORD */}

                            <TextField
                                label="Password"
                                placeholder="Enter your password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                value={password}
                                onChange={(event) =>
                                    setPassword(
                                        event.target.value
                                    )
                                }
                                autoComplete="current-password"
                                className="login-input"
                                fullWidth
                                disabled={loading}
                                slotProps={{
                                    input: {

                                        startAdornment: (

                                            <InputAdornment position="start">

                                                <LockOutlined />

                                            </InputAdornment>

                                        ),


                                        endAdornment: (

                                            <InputAdornment position="end">

                                                <IconButton
                                                    onClick={() =>
                                                        setShowPassword(
                                                            (previous) =>
                                                                !previous
                                                        )
                                                    }
                                                    edge="end"
                                                    disabled={loading}
                                                >

                                                    {showPassword ? (

                                                        <VisibilityOff />

                                                    ) : (

                                                        <Visibility />

                                                    )}

                                                </IconButton>

                                            </InputAdornment>

                                        ),

                                    },
                                }}
                            />


                            {/* OPTIONS */}

                            <Box className="login-options">

                                <FormControlLabel
                                    control={

                                        <Checkbox
                                            checked={
                                                rememberMe
                                            }
                                            onChange={(event) =>
                                                setRememberMe(
                                                    event.target.checked
                                                )
                                            }
                                            disabled={loading}
                                        />

                                    }
                                    label="Remember me"
                                />


                                <Button
                                    type="button"
                                    className="forgot-password"
                                    disabled={loading}
                                >

                                    Forgot password?

                                </Button>

                            </Box>


                            {/* SIGN IN BUTTON */}

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                className="login-button"
                                disabled={loading}
                            >

                                {loading ? (

                                    <CircularProgress
                                        size={24}
                                        sx={{
                                            color: "inherit",
                                        }}
                                    />

                                ) : (

                                    "Sign In"

                                )}

                            </Button>

                        </Box>


                        <Typography className="login-security">

                            🔒 Your account is protected
                            with secure authentication.

                        </Typography>

                    </Box>

                </Box>

            </Box>

        </Box>

    );

}


export default Login;