import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            main: "#10B981",
            light: "#34D399",
            dark: "#047857",
            contrastText: "#FFFFFF",
        },

        secondary: {
            main: "#065F46",
            light: "#D1FAE5",
            dark: "#064E3B",
            contrastText: "#FFFFFF",
        },

        background: {
            default: "#F8FAFC",
            paper: "#FFFFFF",
        },

        text: {
            primary: "#1F2937",
            secondary: "#6B7280",
        },

        success: {
            main: "#16A34A",
        },

        error: {
            main: "#DC2626",
        },

        warning: {
            main: "#F59E0B",
        },

        info: {
            main: "#0284C7",
        },
    },

    typography: {
        fontFamily: "Poppins, sans-serif",

        h1: {
            fontWeight: 700,
        },

        h2: {
            fontWeight: 700,
        },

        h3: {
            fontWeight: 700,
        },

        h4: {
            fontWeight: 700,
        },

        h5: {
            fontWeight: 600,
        },

        h6: {
            fontWeight: 600,
        },

        button: {
            fontWeight: 600,
            textTransform: "none",
        },
    },

    shape: {
        borderRadius: 12,
    },

    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 900,
            lg: 1200,
            xl: 1536,
        },
    },

    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    minHeight: 44,
                    padding: "10px 20px",
                },
            },
        },

        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    boxShadow: "0 4px 20px rgba(15, 23, 42, 0.06)",
                },
            },
        },

        MuiTextField: {
            defaultProps: {
                fullWidth: true,
            },
        },

        MuiTableContainer: {
            styleOverrides: {
                root: {
                    overflowX: "auto",
                },
            },
        },
    },
});

export default theme;