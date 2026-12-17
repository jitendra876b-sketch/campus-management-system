import {
    AccountCircleOutlined,
    Menu,
    NotificationsNoneOutlined,
    Search,
} from "@mui/icons-material";

import {
    Avatar,
    Badge,
    Box,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
} from "@mui/material";

import "./Navbar.css";

function Navbar({ onMenuClick }) {
    return (
        <Box className="navbar">

            {/* Mobile menu */}

            <IconButton
                className="navbar-menu-button"
                onClick={onMenuClick}
                aria-label="Open navigation"
            >
                <Menu />
            </IconButton>

            {/* Page title */}

            <Box className="navbar-title">
                <Typography className="navbar-title-main">
                    Dashboard
                </Typography>

                <Typography className="navbar-title-subtitle">
                    Campus overview
                </Typography>
            </Box>

            {/* Right side */}

            <Box className="navbar-actions">

                {/* Search */}

                <TextField
                    className="navbar-search"
                    placeholder="Search..."
                    size="small"
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        ),
                    }}
                />

                {/* Notifications */}

                <IconButton className="navbar-icon-button">
                    <Badge
                        badgeContent={3}
                        color="error"
                    >
                        <NotificationsNoneOutlined />
                    </Badge>
                </IconButton>

                {/* User */}

                <Box className="navbar-user">

                    <Avatar className="navbar-avatar">
                        <AccountCircleOutlined />
                    </Avatar>

                    <Box className="navbar-user-info">

                        <Typography className="navbar-user-name">
                            Administrator
                        </Typography>

                        <Typography className="navbar-user-role">
                            Admin
                        </Typography>

                    </Box>

                </Box>

            </Box>

        </Box>
    );
}

export default Navbar;