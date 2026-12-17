import {
    Box,
    Button,
    Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { useNavigate } from "react-router-dom";


function TeacherAnswerSheets() {

    const navigate = useNavigate();

    return (

        <Box
            sx={{
                padding: "24px"
            }}
        >

            <Button
                startIcon={<ArrowBackIcon />}
                onClick={() =>
                    navigate("/teacher/dashboard")
                }
                sx={{
                    marginBottom: "20px"
                }}
            >
                Back to Dashboard
            </Button>


            <Typography
                variant="h4"
                fontWeight="700"
            >
                Upload Answer Sheets
            </Typography>


            <Typography
                sx={{
                    marginTop: "10px",
                    color: "#6b7280"
                }}
            >
                Upload and manage student answer sheets here.
            </Typography>

        </Box>

    );

}

export default TeacherAnswerSheets;