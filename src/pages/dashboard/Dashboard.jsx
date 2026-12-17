import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    FolderOpen,
    CheckCircle,
    Activity,
    ArrowRight,
    Code2,
    Loader2,
    RefreshCw,
    ExternalLink,
    GraduationCap,
    AlertCircle
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";

function Dashboard() {
    const { user } = useAuth();

    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/purchases/my-projects");

            const data = Array.isArray(response.data)
                ? response.data
                : [];

            setProjects(data);

            console.log("Dashboard Projects:", data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to load your dashboard."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const completedProjects = projects.filter(
        p => p.status?.toUpperCase() === "COMPLETED"
    );

    const activeProjects = projects.filter(
        p => p.status?.toUpperCase() === "ACTIVE"
    );

    const stats = [
        {
            title: "Total Projects",
            value: projects.length,
            subtitle: "Your purchased projects",
            icon: FolderOpen,
            iconBg: "bg-blue-100",
            iconColor: "text-blue-600"
        },
        {
            title: "Active Projects",
            value: activeProjects.length,
            subtitle: "Currently in progress",
            icon: Activity,
            iconBg: "bg-purple-100",
            iconColor: "text-purple-600"
        },
        {
            title: "Completed Projects",
            value: completedProjects.length,
            subtitle: "Successfully completed",
            icon: CheckCircle,
            iconBg: "bg-green-100",
            iconColor: "text-green-600"
        }
    ];

    const recentProjects = [...projects]
        .sort(
            (a, b) =>
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
        )
        .slice(0, 4);

    const formatDate = (date) => {
        if (!date) return "Recently added";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusStyle = (status) => {
        switch (status?.toUpperCase()) {
            case "COMPLETED":
                return "bg-green-100 text-green-700";

            case "ACTIVE":
                return "bg-blue-100 text-blue-700";

            case "PAYMENT_PENDING":
                return "bg-yellow-100 text-yellow-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="w-full min-w-0 max-w-7xl mx-auto space-y-6">

            {/* Welcome Banner */}
            <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#54218A] via-[#702FA8] to-[#873CC0] p-5 sm:p-8 lg:p-10 text-white">

                <div className="relative z-10 max-w-xl">

                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 mb-4">
                        <GraduationCap size={15} />

                        <span className="text-xs font-semibold tracking-wider">
                            STUDENT DASHBOARD
                        </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                        Welcome back, {user?.fullName?.split(" ")[0] || "Student"}!
                    </h1>

                    <p className="text-purple-100 text-sm sm:text-base leading-relaxed mt-3">
                        Manage your projects and track your progress.
                    </p>

                    <Link
                        to="/projects"
                        className="mt-6 inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-white text-purple-800 px-5 py-3 rounded-xl text-sm font-bold"
                    >
                        Explore Projects
                        <ArrowRight size={18} />
                    </Link>

                </div>

                <div className="absolute right-5 bottom-0 opacity-10 hidden sm:block">
                    <Code2 size={170} />
                </div>

            </section>

            {/* Overview */}
            <section>

                <div className="flex items-center justify-between gap-3 mb-4">

                    <div>
                        <h2 className="text-lg sm:text-xl font-bold text-[#241735]">
                            Your Overview
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            Track your project activities.
                        </p>
                    </div>

                    <button
                        onClick={fetchDashboardData}
                        disabled={loading}
                        className="inline-flex items-center gap-2 rounded-xl border border-purple-100 bg-white px-3 py-2.5 text-xs sm:text-sm font-semibold text-purple-700"
                    >
                        <RefreshCw
                            size={15}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>

                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4 flex items-center gap-3">
                        <AlertCircle
                            size={20}
                            className="text-red-600 shrink-0"
                        />

                        <p className="text-sm text-red-700">
                            {error}
                        </p>
                    </div>
                )}

                {/* Exactly three dashboard statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">

                    {stats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.title}
                                className="min-w-0 bg-white rounded-2xl border border-purple-100 p-4 sm:p-5 shadow-sm"
                            >

                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.iconBg} ${item.iconColor}`}>
                                    <Icon size={21} />
                                </div>

                                <h3 className="text-2xl sm:text-3xl font-bold text-[#241735] mt-4">
                                    {loading ? (
                                        <Loader2
                                            className="animate-spin text-purple-500"
                                            size={24}
                                        />
                                    ) : (
                                        item.value
                                    )}
                                </h3>

                                <p className="text-sm font-semibold text-gray-700 mt-2">
                                    {item.title}
                                </p>

                                <p className="text-xs text-gray-400 mt-1">
                                    {item.subtitle}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </section>

            {/* Recent Projects */}
            <section className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-6">

                <div className="flex items-center justify-between gap-3 mb-5">

                    <div>
                        <h2 className="text-lg sm:text-xl font-bold text-[#241735]">
                            Recent Projects
                        </h2>

                        <p className="text-xs sm:text-sm text-gray-500 mt-1">
                            Continue working on your projects.
                        </p>
                    </div>

                    <Link
                        to="/my-projects"
                        className="text-purple-700 font-bold text-xs sm:text-sm shrink-0"
                    >
                        View All
                    </Link>

                </div>

                {loading ? (
                    <div className="py-12 flex justify-center">
                        <Loader2
                            className="animate-spin text-purple-600"
                            size={30}
                        />
                    </div>

                ) : recentProjects.length === 0 ? (
                    <div className="py-10 text-center">

                        <FolderOpen
                            size={35}
                            className="mx-auto text-purple-500"
                        />

                        <h3 className="font-bold text-gray-800 mt-4">
                            No projects yet
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Your purchased projects will appear here.
                        </p>

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 mt-5 bg-purple-700 text-white px-5 py-3 rounded-xl text-sm font-bold"
                        >
                            Browse Projects
                            <ArrowRight size={16} />
                        </Link>

                    </div>

                ) : (
                    <div className="space-y-3">

                        {recentProjects.map((project) => {

                            const workspaceId = project.workspaceId;

                            return (
                                <article
                                    key={project.id}
                                    className="rounded-xl border border-gray-100 p-3 sm:p-4"
                                >

                                    <div className="flex items-start gap-3">

                                        {project.thumbnailUrl ? (
                                            <img
                                                src={project.thumbnailUrl}
                                                alt={project.projectTitle}
                                                className="w-11 h-11 rounded-xl object-cover shrink-0"
                                            />
                                        ) : (
                                            <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                                                <Code2
                                                    size={21}
                                                    className="text-purple-700"
                                                />
                                            </div>
                                        )}

                                        <div className="flex-1 min-w-0">

                                            <h3 className="font-bold text-sm sm:text-base text-[#241735] break-words">
                                                {project.projectTitle || "Untitled Project"}
                                            </h3>

                                            <p className="text-xs text-gray-400 mt-1">
                                                Added {formatDate(project.createdAt)}
                                            </p>

                                            <span className={`inline-flex mt-2 text-xs font-bold px-2.5 py-1 rounded-full ${getStatusStyle(project.status)}`}>
                                                {project.status || "UNKNOWN"}
                                            </span>

                                        </div>

                                    </div>

                                    {workspaceId ? (
                                        <Link
                                            to={`/workspace/${workspaceId}`}
                                            className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-purple-700 hover:bg-purple-800 text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
                                        >
                                            Open Workspace
                                            <ExternalLink size={14} />
                                        </Link>
                                    ) : (
                                        <div className="mt-3 rounded-xl bg-orange-50 p-3">
                                            <p className="text-xs font-semibold text-orange-700">
                                                Workspace is not available yet.
                                            </p>
                                        </div>
                                    )}

                                </article>
                            );
                        })}

                    </div>
                )}

            </section>

        </div>
    );
}

export default Dashboard;