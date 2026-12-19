import { useEffect, useState } from "react";

const API_URL =
    `${import.meta.env.VITE_API_BASE_URL || "https://uniprojects.kranthidev.space"}/api/admin/dashboard/overview`;

function AdminDashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {
            setLoading(true);
            setError("");

            const token = sessionStorage.getItem("accessToken");

            const response = await fetch(API_URL, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to load dashboard (${response.status})`);
            }

            const data = await response.json();

            setDashboard(data);

        } catch (err) {
            setError(err.message || "Unable to load dashboard.");
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(amount || 0);
    };

    const cards = dashboard ? [
        {
            label: "Total Students",
            value: dashboard.totalStudents,
            icon: "👨‍🎓"
        },
        {
            label: "Total Projects",
            value: dashboard.totalProjects,
            icon: "📚"
        },
        {
            label: "Available Projects",
            value: dashboard.availableProjects,
            icon: "🗂️"
        },
        {
            label: "Total Purchases",
            value: dashboard.totalPurchases,
            icon: "🛒"
        },
        {
            label: "Active Projects",
            value: dashboard.activeProjects,
            icon: "⚡"
        },
        {
            label: "Completed Projects",
            value: dashboard.completedProjects,
            icon: "✅"
        },
        {
            label: "Pending Purchases",
            value: dashboard.pendingPurchases,
            icon: "⏳"
        },
        {
            label: "Pending Payments",
            value: dashboard.pendingPayments,
            icon: "💳"
        }
    ] : [];

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Admin Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Monitor your UniProjects platform.
                    </p>
                </div>

                <button
                    onClick={fetchDashboard}
                    disabled={loading}
                    className="rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
                >
                    Refresh
                </button>

            </div>

            {/* Error */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                    {error}
                </div>
            )}

            {/* Loading */}
            {loading ? (

                <div className="rounded-xl border bg-white p-12 text-center text-gray-500">
                    Loading dashboard...
                </div>

            ) : dashboard ? (

                <>
                    {/* Overview Cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                        {cards.map((card, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                            >

                                <div className="flex items-center justify-between">

                                    <p className="text-sm font-medium text-gray-500">
                                        {card.label}
                                    </p>

                                    <span className="text-2xl">
                                        {card.icon}
                                    </span>

                                </div>

                                <h2 className="mt-4 text-3xl font-bold text-gray-900">
                                    {card.value ?? 0}
                                </h2>

                            </div>
                        ))}

                    </div>

                    {/* Payment Overview */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                        <div className="rounded-xl border border-gray-200 bg-white p-6">

                            <h2 className="text-lg font-semibold text-gray-900">
                                Payment Overview
                            </h2>

                            <div className="mt-6 space-y-5">

                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">
                                        Successful Payments
                                    </span>

                                    <span className="font-semibold text-green-600">
                                        {dashboard.successfulPayments ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">
                                        Failed Payments
                                    </span>

                                    <span className="font-semibold text-red-600">
                                        {dashboard.failedPayments ?? 0}
                                    </span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-sm text-gray-500">
                                        Pending Payments
                                    </span>

                                    <span className="font-semibold text-yellow-600">
                                        {dashboard.pendingPayments ?? 0}
                                    </span>
                                </div>

                            </div>

                        </div>

                        {/* Revenue */}
                        <div className="rounded-xl border border-gray-200 bg-white p-6">

                            <h2 className="text-lg font-semibold text-gray-900">
                                Revenue Overview
                            </h2>

                            <p className="mt-6 text-sm text-gray-500">
                                Total Successful Revenue
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-green-600">
                                {formatCurrency(dashboard.totalRevenue)}
                            </h2>

                            <p className="mt-3 text-xs text-gray-400">
                                Based on successful payments.
                            </p>

                        </div>

                    </div>

                </>

            ) : (

                <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
                    No dashboard data available.
                </div>

            )}

        </div>
    );
}

export default AdminDashboard;