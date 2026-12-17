import { useEffect, useState } from "react";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Chip,
    CircularProgress,
    FormControlLabel,
    Grid,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import DeleteIcon from "@mui/icons-material/Delete";

import axiosClient from "../../api/axiosClient";

import DashboardLayout from "../../layouts/DashboardLayout/DashboardLayout";


const DAYS = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

const DEFAULT_START_TIMES = [
    "08:00",
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "14:00",
    "15:00",
    "16:00",
];


function Timetable() {

    const [teachers, setTeachers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [timetables, setTimetables] = useState([]);

    const [selectedTeachers, setSelectedTeachers] = useState([]);
    const [selectedCourses, setSelectedCourses] = useState([]);

    const [selectedDays, setSelectedDays] = useState([
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
    ]);

    const [selectedStartTimes, setSelectedStartTimes] =
        useState(DEFAULT_START_TIMES);

    const [roomNumbers, setRoomNumbers] =
        useState("Room 101, Room 102");

    const [classDurationMinutes, setClassDurationMinutes] =
        useState(60);

    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] =
        useState("success");


    useEffect(() => {
        loadData();
    }, []);


    const showMessage = (
        text,
        type = "success"
    ) => {
        setMessage(text);
        setMessageType(type);
    };


    const loadData = async () => {

        try {

            setPageLoading(true);

            const [
                teachersResponse,
                coursesResponse,
                timetableResponse,
            ] = await Promise.all([
                axiosClient.get("/api/admin/teachers"),
                axiosClient.get("/api/admin/courses"),
                axiosClient.get("/api/admin/timetable"),
            ]);


            const teacherData =
                teachersResponse.data?.content ||
                teachersResponse.data ||
                [];


            const courseData =
                coursesResponse.data?.content ||
                coursesResponse.data ||
                [];


            const timetableData =
                timetableResponse.data || [];


            setTeachers(
                Array.isArray(teacherData)
                    ? teacherData
                    : []
            );


            setCourses(
                Array.isArray(courseData)
                    ? courseData
                    : []
            );


            setTimetables(
                Array.isArray(timetableData)
                    ? timetableData
                    : []
            );

        } catch (error) {

            console.error(
                "Failed to load timetable data:",
                error
            );

            showMessage(
                "Failed to load teachers, courses, or timetable.",
                "error"
            );

        } finally {

            setPageLoading(false);

        }
    };


    const handleTeacherChange = (teacherId) => {

        setSelectedTeachers((previous) => {

            if (previous.includes(teacherId)) {

                return previous.filter(
                    (id) => id !== teacherId
                );

            }

            return [
                ...previous,
                teacherId,
            ];

        });

    };


    const handleCourseChange = (courseId) => {

        setSelectedCourses((previous) => {

            if (previous.includes(courseId)) {

                return previous.filter(
                    (id) => id !== courseId
                );

            }

            return [
                ...previous,
                courseId,
            ];

        });

    };


    const handleDayChange = (day) => {

        setSelectedDays((previous) => {

            if (previous.includes(day)) {

                return previous.filter(
                    (item) => item !== day
                );

            }

            return [
                ...previous,
                day,
            ];

        });

    };


    const handleStartTimeChange = (time) => {

        setSelectedStartTimes((previous) => {

            if (previous.includes(time)) {

                return previous.filter(
                    (item) => item !== time
                );

            }

            return [
                ...previous,
                time,
            ];

        });

    };


    const handleGenerate = async () => {

        const rooms = roomNumbers
            .split(",")
            .map((room) => room.trim())
            .filter((room) => room !== "");


        if (selectedTeachers.length === 0) {

            showMessage(
                "Please select at least one teacher.",
                "error"
            );

            return;
        }


        if (selectedCourses.length === 0) {

            showMessage(
                "Please select at least one course.",
                "error"
            );

            return;
        }


        if (selectedDays.length === 0) {

            showMessage(
                "Please select at least one day.",
                "error"
            );

            return;
        }


        if (selectedStartTimes.length === 0) {

            showMessage(
                "Please select at least one start time.",
                "error"
            );

            return;
        }


        if (rooms.length === 0) {

            showMessage(
                "Please enter at least one room.",
                "error"
            );

            return;
        }


        if (
            !classDurationMinutes ||
            Number(classDurationMinutes) <= 0
        ) {

            showMessage(
                "Class duration must be greater than 0.",
                "error"
            );

            return;
        }


        try {

            setLoading(true);

            const response =
                await axiosClient.post(
                    "/api/admin/timetable/generate",
                    {
                        teacherIds: selectedTeachers,
                        courseIds: selectedCourses,
                        days: selectedDays,
                        startTimes: selectedStartTimes,
                        roomNumbers: rooms,
                        classDurationMinutes:
                            Number(classDurationMinutes),
                    }
                );


            const generatedData =
                response.data || [];


            setTimetables((previous) => [
                ...previous,
                ...generatedData,
            ]);


            showMessage(
                `${generatedData.length} timetable entries generated successfully.`,
                "success"
            );

        } catch (error) {

            console.error(
                "Failed to generate timetable:",
                error
            );


            const errorMessage =
                error?.response?.data?.message ||
                error?.response?.data ||
                "Failed to generate timetable.";


            showMessage(
                typeof errorMessage === "string"
                    ? errorMessage
                    : "Failed to generate timetable.",
                "error"
            );

        } finally {

            setLoading(false);

        }

    };


    const handleDelete = async (id) => {

        try {

            await axiosClient.delete(
                `/api/admin/timetable/${id}`
            );


            setTimetables((previous) =>
                previous.filter(
                    (item) => item.id !== id
                )
            );


            showMessage(
                "Timetable entry deleted successfully.",
                "success"
            );

        } catch (error) {

            console.error(
                "Failed to delete timetable:",
                error
            );

            showMessage(
                "Failed to delete timetable entry.",
                "error"
            );

        }

    };


    const getTeacherName = (teacher) => {

        if (
            teacher.firstName ||
            teacher.lastName
        ) {

            return `${teacher.firstName || ""} ${
                teacher.lastName || ""
            }`.trim();

        }

        return (
            teacher.name ||
            `Teacher ${teacher.id}`
        );

    };


    const getCourseName = (course) => {

        return (
            course.courseName ||
            course.name ||
            `Course ${course.id}`
        );

    };


    return (

        <DashboardLayout>

            <Box
                sx={{
                    p: {
                        xs: 2,
                        md: 4,
                    },
                    minHeight: "100vh",
                }}
            >

                {/* PAGE TITLE */}

                <Typography
                    variant="h4"
                    fontWeight={700}
                    sx={{ mb: 1 }}
                >
                    AI Timetable Generator
                </Typography>


                <Typography
                    color="text.secondary"
                    sx={{ mb: 3 }}
                >
                    Select the available teachers, courses,
                    days, times and rooms. The system will
                    automatically generate timetable entries
                    while checking teacher and room conflicts.
                </Typography>


                {/* GENERATOR CARD */}

                <Card
                    sx={{
                        borderRadius: 3,
                        mb: 4,
                    }}
                >

                    <CardContent>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                mb: 3,
                            }}
                        >

                            <AutoAwesomeIcon />

                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                Generate Timetable
                            </Typography>

                        </Box>


                        {pageLoading ? (

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    py: 5,
                                }}
                            >
                                <CircularProgress />
                            </Box>

                        ) : (

                            <Grid
                                container
                                spacing={3}
                            >

                                {/* TEACHERS */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <Typography
                                        fontWeight={600}
                                        sx={{ mb: 1 }}
                                    >
                                        Select Teachers
                                    </Typography>


                                    <Box
                                        sx={{
                                            maxHeight: 200,
                                            overflowY: "auto",
                                            border:
                                                "1px solid #ddd",
                                            borderRadius: 2,
                                            p: 1,
                                        }}
                                    >

                                        {teachers.length === 0 ? (

                                            <Typography
                                                color="text.secondary"
                                            >
                                                No teachers found.
                                            </Typography>

                                        ) : (

                                            teachers.map(
                                                (teacher) => (

                                                    <FormControlLabel
                                                        key={teacher.id}
                                                        control={
                                                            <Checkbox
                                                                checked={
                                                                    selectedTeachers.includes(
                                                                        teacher.id
                                                                    )
                                                                }
                                                                onChange={() =>
                                                                    handleTeacherChange(
                                                                        teacher.id
                                                                    )
                                                                }
                                                            />
                                                        }
                                                        label={
                                                            getTeacherName(
                                                                teacher
                                                            )
                                                        }
                                                    />

                                                )
                                            )

                                        )}

                                    </Box>

                                </Grid>


                                {/* COURSES */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <Typography
                                        fontWeight={600}
                                        sx={{ mb: 1 }}
                                    >
                                        Select Courses
                                    </Typography>


                                    <Box
                                        sx={{
                                            maxHeight: 200,
                                            overflowY: "auto",
                                            border:
                                                "1px solid #ddd",
                                            borderRadius: 2,
                                            p: 1,
                                        }}
                                    >

                                        {courses.length === 0 ? (

                                            <Typography
                                                color="text.secondary"
                                            >
                                                No courses found.
                                            </Typography>

                                        ) : (

                                            courses.map(
                                                (course) => (

                                                    <FormControlLabel
                                                        key={course.id}
                                                        control={
                                                            <Checkbox
                                                                checked={
                                                                    selectedCourses.includes(
                                                                        course.id
                                                                    )
                                                                }
                                                                onChange={() =>
                                                                    handleCourseChange(
                                                                        course.id
                                                                    )
                                                                }
                                                            />
                                                        }
                                                        label={
                                                            getCourseName(
                                                                course
                                                            )
                                                        }
                                                    />

                                                )
                                            )

                                        )}

                                    </Box>

                                </Grid>


                                {/* DAYS */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <Typography
                                        fontWeight={600}
                                        sx={{ mb: 1 }}
                                    >
                                        Working Days
                                    </Typography>


                                    <Box>

                                        {DAYS.map(
                                            (day) => (

                                                <FormControlLabel
                                                    key={day}
                                                    control={
                                                        <Checkbox
                                                            checked={
                                                                selectedDays.includes(
                                                                    day
                                                                )
                                                            }
                                                            onChange={() =>
                                                                handleDayChange(
                                                                    day
                                                                )
                                                            }
                                                        />
                                                    }
                                                    label={day}
                                                />

                                            )
                                        )}

                                    </Box>

                                </Grid>


                                {/* START TIMES */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <Typography
                                        fontWeight={600}
                                        sx={{ mb: 1 }}
                                    >
                                        Available Start Times
                                    </Typography>


                                    <Box>

                                        {DEFAULT_START_TIMES.map(
                                            (time) => (

                                                <FormControlLabel
                                                    key={time}
                                                    control={
                                                        <Checkbox
                                                            checked={
                                                                selectedStartTimes.includes(
                                                                    time
                                                                )
                                                            }
                                                            onChange={() =>
                                                                handleStartTimeChange(
                                                                    time
                                                                )
                                                            }
                                                        />
                                                    }
                                                    label={time}
                                                />

                                            )
                                        )}

                                    </Box>

                                </Grid>


                                {/* ROOMS */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <TextField
                                        fullWidth
                                        label="Room Numbers"
                                        value={roomNumbers}
                                        onChange={(event) =>
                                            setRoomNumbers(
                                                event.target.value
                                            )
                                        }
                                        helperText="Separate multiple rooms with commas. Example: Room 101, Room 102, Lab 1"
                                    />

                                </Grid>


                                {/* CLASS DURATION */}

                                <Grid
                                    item
                                    xs={12}
                                    md={6}
                                >

                                    <TextField
                                        fullWidth
                                        type="number"
                                        label="Class Duration (Minutes)"
                                        value={
                                            classDurationMinutes
                                        }
                                        onChange={(event) =>
                                            setClassDurationMinutes(
                                                event.target.value
                                            )
                                        }
                                    />

                                </Grid>


                                {/* GENERATE BUTTON */}

                                <Grid
                                    item
                                    xs={12}
                                >

                                    <Button
                                        variant="contained"
                                        size="large"
                                        startIcon={
                                            loading
                                                ? (
                                                    <CircularProgress
                                                        size={20}
                                                        color="inherit"
                                                    />
                                                )
                                                : (
                                                    <AutoAwesomeIcon />
                                                )
                                        }
                                        onClick={
                                            handleGenerate
                                        }
                                        disabled={loading}
                                        sx={{
                                            minWidth: 220,
                                            py: 1.5,
                                        }}
                                    >
                                        {loading
                                            ? "Generating..."
                                            : "Generate Timetable"}
                                    </Button>

                                </Grid>

                            </Grid>

                        )}

                    </CardContent>

                </Card>


                {/* GENERATED TIMETABLE */}

                <Card
                    sx={{
                        borderRadius: 3,
                    }}
                >

                    <CardContent>

                        <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 3 }}
                        >
                            Generated Timetable
                        </Typography>


                        {pageLoading ? (

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    py: 4,
                                }}
                            >
                                <CircularProgress />
                            </Box>

                        ) : timetables.length === 0 ? (

                            <Typography
                                color="text.secondary"
                            >
                                No timetable entries found.
                                Generate a timetable to see
                                the results here.
                            </Typography>

                        ) : (

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 1.5,
                                }}
                            >

                                {timetables.map(
                                    (item) => (

                                        <Card
                                            key={item.id}
                                            variant="outlined"
                                        >

                                            <CardContent
                                                sx={{
                                                    display: "flex",
                                                    justifyContent:
                                                        "space-between",
                                                    alignItems:
                                                        "center",
                                                    gap: 2,
                                                    flexWrap:
                                                        "wrap",
                                                }}
                                            >

                                                <Box>

                                                    <Typography
                                                        variant="subtitle1"
                                                        fontWeight={700}
                                                    >
                                                        {item.courseName}
                                                    </Typography>


                                                    <Typography
                                                        color="text.secondary"
                                                    >
                                                        Teacher:{" "}
                                                        {item.teacherName}
                                                    </Typography>

                                                </Box>


                                                <Box
                                                    sx={{
                                                        display:
                                                            "flex",
                                                        gap: 1,
                                                        alignItems:
                                                            "center",
                                                        flexWrap:
                                                            "wrap",
                                                    }}
                                                >

                                                    <Chip
                                                        label={
                                                            item.day
                                                        }
                                                    />


                                                    <Chip
                                                        label={`${item.startTime} - ${item.endTime}`}
                                                    />


                                                    <Chip
                                                        label={
                                                            item.roomNo
                                                        }
                                                    />


                                                    <Button
                                                        color="error"
                                                        startIcon={
                                                            <DeleteIcon />
                                                        }
                                                        onClick={() =>
                                                            handleDelete(
                                                                item.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </Button>

                                                </Box>

                                            </CardContent>

                                        </Card>

                                    )
                                )}

                            </Box>

                        )}

                    </CardContent>

                </Card>


                <Snackbar
                    open={Boolean(message)}
                    autoHideDuration={4000}
                    onClose={() =>
                        setMessage("")
                    }
                >

                    <Alert
                        severity={messageType}
                        onClose={() =>
                            setMessage("")
                        }
                    >
                        {message}
                    </Alert>

                </Snackbar>

            </Box>

        </DashboardLayout>

    );

}


export default Timetable;