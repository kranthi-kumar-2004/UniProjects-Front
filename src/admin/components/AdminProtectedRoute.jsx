import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AdminProtectedRoute() {

    const { user, loading } = useAuth();
    const location = useLocation();

    const token = sessionStorage.getItem("accessToken");

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
            </div>
        );
    }

    if (!token || !user) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    const role = String(user.role || "")
        .replace("ROLE_", "")
        .toUpperCase();

    if (role !== "ADMIN") {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default AdminProtectedRoute;