import {
    Assessment,
    CalendarMonth,
    Class,
    Dashboard,
    EventNote,
    Group,
    Logout,
    MenuBook,
    Payments,
    School,
    Settings,
} from "@mui/icons-material";

import {
    Box,
    Button,
    Divider,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";

import { useLocation, useNavigate } from "react-router-dom";

import "./Sidebar.css";

const menuItems = [
    {
        label: "Dashboard",
        path: "/dashboard",
        icon: <Dashboard />,
    },
    {
        label: "Students",
        path: "/students",
        icon: <Group />,
    },
    {
        label: "Teachers",
        path: "/teachers",
        icon: <School />,
    },
    {
        label: "Courses",
        path: "/courses",
        icon: <MenuBook />,
    },
    {
        label: "Attendance",
        path: "/attendance",
        icon: <EventNote />,
    },
    {
        label: "Examinations",
        path: "/examinations",
        icon: <Assessment />,
    },
    {
        label: "Marks",
        path: "/marks",
        icon: <Class />,
    },
    {
        label: "Fees",
        path: "/fees",
        icon: <Payments />,
    },
    {
        label: "Timetable",
        path: "/timetable",
        icon: <CalendarMonth />,
    },
];

function Sidebar({ mobileOpen, onClose }) {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavigation = (path) => {
        navigate(path);

        if (onClose) {
            onClose();
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("demoLoggedIn");
        sessionStorage.removeItem("demoLoggedIn");

        navigate("/login");

        if (onClose) {
            onClose();
        }
    };

    const sidebarContent = (
        <Box className="sidebar-content">

            {/* Logo */}

            <Box className="sidebar-brand">

                <Box className="sidebar-logo">
                    CMS
                </Box>

                <Box>
                    <Typography className="sidebar-brand-name">
                        Campus
                    </Typography>

                    <Typography className="sidebar-brand-subtitle">
                        Management System
                    </Typography>
                </Box>

            </Box>

            <Divider className="sidebar-divider" />

            {/* Main menu */}

            <Box className="sidebar-menu">

                <Typography className="sidebar-section-title">
                    MAIN MENU
                </Typography>

                <List disablePadding>

                    {menuItems.map((item) => {

                        const active =
                            location.pathname === item.path;

                        return (
                            <ListItemButton
                                key={item.path}
                                selected={active}
                                onClick={() =>
                                    handleNavigation(item.path)
                                }
                                className={`sidebar-item ${
                                    active
                                        ? "sidebar-item-active"
                                        : ""
                                }`}
                            >

                                <ListItemIcon className="sidebar-item-icon">
                                    {item.icon}
                                </ListItemIcon>

                                <ListItemText
                                    primary={item.label}
                                    className="sidebar-item-text"
                                />

                            </ListItemButton>
                        );
                    })}

                </List>

            </Box>

            {/* Bottom menu */}

            <Box className="sidebar-bottom">

                <Button
                    fullWidth
                    startIcon={<Settings />}
                    className="sidebar-settings"
                >
                    Settings
                </Button>

                <Button
                    fullWidth
                    startIcon={<Logout />}
                    className="sidebar-logout"
                    onClick={handleLogout}
                >
                    Logout
                </Button>

            </Box>

        </Box>
    );

    return (
        <>
            {/* Desktop sidebar */}

            <Box className="desktop-sidebar">
                {sidebarContent}
            </Box>

            {/* Mobile sidebar */}

            <Drawer
                anchor="left"
                open={mobileOpen}
                onClose={onClose}
                className="mobile-sidebar"
            >
                {sidebarContent}
            </Drawer>
        </>
    );
}

export default Sidebar;