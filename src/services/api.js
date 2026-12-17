import axios from "axios";

const api = axios.create({
    baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("accessToken");

        config.headers = config.headers || {};

        if (!config.skipAuth && token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        console.log("API Request:", {
            url: config.url,
            method: config.method,
            hasAuthorization: !!config.headers.Authorization
        });

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("API ERROR DETAILS:", {
            url: error.config?.url,
            method: error.config?.method,
            status: error.response?.status,
            responseData: error.response?.data,
            message: error.message,
            stack: error.stack
        });

        return Promise.reject(error);
    }
);

export default api;