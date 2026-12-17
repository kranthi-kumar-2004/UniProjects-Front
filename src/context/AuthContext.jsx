import {
    createContext,
    useContext,
    useState,
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {
        try {
            const savedUser = sessionStorage.getItem("user");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            sessionStorage.removeItem("user");
            return null;
        }
    });

    const [loading, setLoading] = useState(false);

    // Save authentication details
    const saveAuth = (data) => {

        if (!data || !data.token) {
            throw new Error(
                "Authentication succeeded, but the server did not return a JWT token."
            );
        }

        const userData = {
            userId: data.userId,
            fullName: data.fullName,
            email: data.email,
            role: data.role,
            referralCode: data.referralCode,
        };

        sessionStorage.setItem("accessToken", data.token);
        sessionStorage.setItem("user", JSON.stringify(userData));

        setUser(userData);
    };

    // Normal Login
    const login = async (credentials) => {
        setLoading(true);

        try {
            const response = await api.post(
                "/auth/login",
                credentials,
                { skipAuth: true }
            );

            saveAuth(response.data);

            return response.data;

        } finally {
            setLoading(false);
        }
    };

    // Normal Registration
    const register = async (userData) => {
        setLoading(true);

        try {
            const response = await api.post(
                "/auth/register",
                userData,
                { skipAuth: true }
            );

            saveAuth(response.data);

            return response.data;

        } finally {
            setLoading(false);
        }
    };

    // Google Login
    const googleLogin = async (credential) => {
        setLoading(true);

        try {
            const response = await api.post(
                "/auth/google/login",
                { credential },
                { skipAuth: true }
            );

            saveAuth(response.data);

            return response.data;

        } finally {
            setLoading(false);
        }
    };

    // Google Registration
    const googleRegister = async (userData) => {
        setLoading(true);

        try {
            const response = await api.post(
                "/auth/google/register",
                userData,
                { skipAuth: true }
            );

            saveAuth(response.data);

            return response.data;

        } finally {
            setLoading(false);
        }
    };

    // Logout
    const logout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("user");

        setUser(null);
    };

    const value = {
        user,
        loading,
        isAuthenticated: !!user,

        login,
        register,

        googleLogin,
        googleRegister,

        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom Hook
export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}

export { AuthContext };