import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute() {

    const { user, loading } = useAuth();

    const token = sessionStorage.getItem("accessToken");

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }

    const role = String(user.role || "")
        .replace("ROLE_", "")
        .toUpperCase();

    if (role === "ADMIN") {
        return <Navigate to="/admin" replace />;
    }

    if (role !== "STUDENT") {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;