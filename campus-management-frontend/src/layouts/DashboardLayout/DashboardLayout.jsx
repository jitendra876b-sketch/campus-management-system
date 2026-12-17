import { useState } from "react";

import { Box } from "@mui/material";

import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

import "./DashboardLayout.css";

function DashboardLayout({ children }) {
    const [mobileSidebarOpen, setMobileSidebarOpen] =
        useState(false);

    return (
        <Box className="dashboard-layout">

            <Sidebar
                mobileOpen={mobileSidebarOpen}
                onClose={() => setMobileSidebarOpen(false)}
            />

            <Box className="dashboard-main">

                <Navbar
                    onMenuClick={() =>
                        setMobileSidebarOpen(true)
                    }
                />

                <Box className="dashboard-content">
                    {children}
                </Box>

            </Box>

        </Box>
    );
}

export default DashboardLayout;