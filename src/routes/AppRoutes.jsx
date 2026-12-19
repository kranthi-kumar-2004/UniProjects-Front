import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

// Student Pages
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import CategoryProjects from "../pages/CategoryProjects";

import MyProjects from "../pages/dashboard/MyProjects";
import Support from "../pages/dashboard/Support";
import Dashboard from "../pages/dashboard/Dashboard";
import Referrals from "../pages/dashboard/Referrals";
import Workspace from "../pages/dashboard/Workspace";

import Payment from "../pages/Payment";
import CustomProject from "../pages/CustomProject";
import Checkout from "../pages/Checkout";
import Profile from "../pages/Profile";

// Route Guards
import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

// Admin Components
import AdminLayout from "../admin/components/AdminLayout";
import AdminProtectedRoute from "../admin/components/AdminProtectedRoute";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import Students from "../pages/admin/Students";
import AdminProjects from "../pages/admin/Projects";
import Purchases from "../pages/admin/Purchases";
import Payments from "../pages/admin/Payments";
import CustomRequests from "../pages/admin/CustomRequests";
import AdminReferrals from "../pages/admin/Referrals";
import AdminSettings from "../pages/admin/Settings";


function AppRoutes() {

    return (
        <Routes>

            {/* ================= PUBLIC ROUTES ================= */}

            <Route element={<MainLayout />}>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route element={<GuestRoute />}>

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                </Route>

            </Route>


            {/* ================= STUDENT ROUTES ================= */}

            <Route element={<ProtectedRoute />}>

                <Route element={<DashboardLayout />}>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/my-projects"
                        element={<MyProjects />}
                    />

                    <Route
                        path="/referrals"
                        element={<Referrals />}
                    />

                    <Route
                        path="/payment"
                        element={<Payment />}
                    />

                    <Route
                        path="/support"
                        element={<Support />}
                    />

                    <Route
                        path="/custom-project"
                        element={<CustomProject />}
                    />

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/projects/:id"
                        element={<ProjectDetails />}
                    />

                    <Route
                        path="/categories/:category"
                        element={<CategoryProjects />}
                    />

                    <Route
                        path="/checkout"
                        element={<Checkout />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                    <Route
                        path="/workspace/:workspaceId"
                        element={<Workspace />}
                    />

                </Route>

            </Route>


            {/* ================= ADMIN ROUTES ================= */}

            <Route element={<AdminProtectedRoute />}>

                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    {/* Admin Dashboard */}
                    <Route
                        index
                        element={<AdminDashboard />}
                    />

                    {/* Student Management */}
                    <Route
                        path="students"
                        element={<Students />}
                    />

                    {/* Project Management */}
                    <Route
                        path="projects"
                        element={<AdminProjects />}
                    />

                    {/* Purchase Management */}
                    <Route
                        path="purchases"
                        element={<Purchases />}
                    />

                    {/* Payment Management */}
                    <Route
                        path="payments"
                        element={<Payments />}
                    />

                    {/* Custom Project Requests */}
                    <Route
                        path="custom-requests"
                        element={<CustomRequests />}
                    />

                    {/* Referral Management */}
                    <Route
                        path="referrals"
                        element={<AdminReferrals />}
                    />

                    {/* Admin Settings */}
                    <Route
                        path="settings"
                        element={<AdminSettings />}
                    />

                </Route>

            </Route>

        </Routes>
    );
}

export default AppRoutes;