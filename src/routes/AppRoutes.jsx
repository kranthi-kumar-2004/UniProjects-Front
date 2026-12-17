import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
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
import Login from "../pages/Login";
import Register from "../pages/Register";
import Checkout from "../pages/Checkout";
import Profile from "../pages/Profile";

import ProtectedRoute from "./ProtectedRoute";
import GuestRoute from "./GuestRoute";

function AppRoutes() {

    return (
        <Routes>

            {/* Public Website */}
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


            {/* Protected Student Dashboard */}
            <Route element={<ProtectedRoute />}>

                <Route element={<DashboardLayout />}>

                    {/* Dashboard */}
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    {/* My Projects */}
                    <Route
                        path="/my-projects"
                        element={<MyProjects />}
                    />

                    {/* Referrals */}
                    <Route
                        path="/referrals"
                        element={<Referrals />}
                    />

                    {/* Payment */}
                    <Route
                        path="/payment"
                        element={<Payment />}
                    />

                    {/* Support */}
                    <Route
                        path="/support"
                        element={<Support />}
                    />

                    {/* Custom Project Request */}
                    <Route
                        path="/custom-project"
                        element={<CustomProject />}
                    />

                    {/* Explore Projects */}
                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    {/* Project Details */}
                    <Route
                        path="/projects/:id"
                        element={<ProjectDetails />}
                    />

                    {/* Category Projects */}
                    <Route
                        path="/categories/:category"
                        element={<CategoryProjects />}
                    />

                    {/* Checkout */}
                    <Route
                        path="/checkout"
                        element={<Checkout />}
                    />

                    {/* Profile */}
                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                    {/* Project Workspace */}
                    <Route
                        path="/workspace/:workspaceId"
                        element={<Workspace />}
                    />

                </Route>

            </Route>

        </Routes>
    );
}

export default AppRoutes;