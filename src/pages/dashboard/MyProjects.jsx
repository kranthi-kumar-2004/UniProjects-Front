import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    FolderOpen,
    Search,
    CheckCircle2,
    ArrowRight,
    Code2,
    ExternalLink,
    RefreshCw,
    AlertCircle,
    Clock,
    Loader2
} from "lucide-react";
import api from "../../services/api";

function MyProjects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("ALL");

    const fetchProjects = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/purchases/my-projects");

            const data = Array.isArray(response.data)
                ? response.data
                : [];

            setProjects(data);

            console.log("My Projects API Response:", data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to load your projects."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const filteredProjects = useMemo(() => {
        return projects.filter((project) => {
            const title = project.projectTitle || "";

            const matchesSearch = title
                .toLowerCase()
                .includes(search.toLowerCase());

            const status = project.status?.toUpperCase();

            const matchesFilter =
                filter === "ALL" ||
                (filter === "ACTIVE" && status === "ACTIVE") ||
                (filter === "COMPLETED" && status === "COMPLETED");

            return matchesSearch && matchesFilter;
        });
    }, [projects, search, filter]);

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusStyle = (status) => {
        switch (status?.toUpperCase()) {
            case "ACTIVE":
                return "bg-blue-50 text-blue-700";
            case "COMPLETED":
                return "bg-green-50 text-green-700";
            case "PAYMENT_PENDING":
                return "bg-yellow-50 text-yellow-700";
            case "CANCELLED":
                return "bg-red-50 text-red-700";
            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    const formatStatus = (status) => {
        if (!status) return "Unknown";

        return status
            .toLowerCase()
            .replaceAll("_", " ")
            .replace(/\b\w/g, (char) => char.toUpperCase());
    };

    const activeCount = projects.filter(
        p => p.status?.toUpperCase() === "ACTIVE"
    ).length;

    const completedCount = projects.filter(
        p => p.status?.toUpperCase() === "COMPLETED"
    ).length;

    return (
        <main className="w-full max-w-7xl mx-auto space-y-6">

            {/* Header */}
            <section>
                <p className="text-sm font-semibold text-purple-700">
                    MY WORKSPACE
                </p>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241735] mt-2">
                    My Projects
                </h1>

                <p className="text-sm text-gray-500 mt-2">
                    Access your purchased projects and track their progress.
                </p>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">

                <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5">
                    <FolderOpen className="text-purple-600 mb-3" size={25} />

                    <h2 className="text-2xl font-bold text-[#241735]">
                        {loading ? "..." : projects.length}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Total Projects
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5">
                    <Clock className="text-blue-600 mb-3" size={25} />

                    <h2 className="text-2xl font-bold text-[#241735]">
                        {loading ? "..." : activeCount}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Active Projects
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-5">
                    <CheckCircle2 className="text-green-600 mb-3" size={25} />

                    <h2 className="text-2xl font-bold text-[#241735]">
                        {loading ? "..." : completedCount}
                    </h2>

                    <p className="text-xs text-gray-500 mt-1">
                        Completed Projects
                    </p>
                </div>

            </section>

            {/* Search and Filter */}
            <section className="bg-white rounded-2xl border border-purple-100 p-4">

                <div className="relative">
                    <Search
                        size={19}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search your projects..."
                        className="w-full min-h-12 bg-gray-50 rounded-xl pl-11 pr-4 text-sm outline-none focus:ring-2 focus:ring-purple-200"
                    />
                </div>

                <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                    {["ALL", "ACTIVE", "COMPLETED"].map((item) => (
                        <button
                            key={item}
                            onClick={() => setFilter(item)}
                            className={`shrink-0 px-4 py-2.5 rounded-lg text-xs font-bold ${
                                filter === item
                                    ? "bg-purple-700 text-white"
                                    : "bg-purple-50 text-gray-600"
                            }`}
                        >
                            {item === "ALL" ? "All Projects" : item}
                        </button>
                    ))}
                </div>

            </section>

            {/* Projects */}
            <section>

                {loading ? (
                    <div className="py-16 flex justify-center">
                        <Loader2
                            className="animate-spin text-purple-700"
                            size={32}
                        />
                    </div>

                ) : error ? (
                    <div className="bg-red-50 rounded-2xl p-6 text-center">
                        <AlertCircle
                            className="mx-auto text-red-500 mb-3"
                            size={28}
                        />

                        <p className="text-sm text-red-700">
                            {error}
                        </p>

                        <button
                            onClick={fetchProjects}
                            className="mt-4 text-sm font-bold text-red-700 underline"
                        >
                            Try Again
                        </button>
                    </div>

                ) : filteredProjects.length === 0 ? (
                    <div className="bg-white border border-dashed border-purple-200 rounded-3xl py-16 px-5 text-center">

                        <FolderOpen
                            size={34}
                            className="mx-auto text-purple-600"
                        />

                        <h2 className="text-lg font-bold text-[#241735] mt-5">
                            {projects.length === 0
                                ? "No projects purchased yet"
                                : "No matching projects found"}
                        </h2>

                        <p className="text-sm text-gray-500 mt-2">
                            Explore projects to get started.
                        </p>

                        <Link
                            to="/projects"
                            className="inline-flex items-center gap-2 mt-6 bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold"
                        >
                            Explore Projects
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">

                        {filteredProjects.map((project) => {

                            const workspaceId = project.workspaceId;

                            return (
                                <article
                                    key={project.id}
                                    className="min-w-0 bg-white rounded-2xl border border-purple-100 p-4 sm:p-5 shadow-sm"
                                >

                                    <div className="flex items-start justify-between gap-3">

                                        {project.thumbnailUrl ? (
                                            <img
                                                src={project.thumbnailUrl}
                                                alt={project.projectTitle}
                                                className="w-12 h-12 rounded-xl object-cover shrink-0"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700 shrink-0">
                                                <Code2 size={24} />
                                            </div>
                                        )}

                                        <span
                                            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(project.status)}`}
                                        >
                                            {formatStatus(project.status)}
                                        </span>

                                    </div>

                                    <h3 className="font-bold text-lg text-[#241735] mt-5 break-words">
                                        {project.projectTitle || "Untitled Project"}
                                    </h3>

                                    <p className="text-xs text-gray-400 mt-2">
                                        Purchased on: {formatDate(project.createdAt)}
                                    </p>

                                    {project.expectedDeliveryDate && (
                                        <p className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                                            <Clock size={14} />
                                            Expected delivery: {formatDate(project.expectedDeliveryDate)}
                                        </p>
                                    )}

                                    {/* Workspace Navigation */}
                                    {workspaceId ? (
                                        <Link
                                            to={`/workspace/${workspaceId}`}
                                            className="mt-5 w-full flex items-center justify-center gap-2 rounded-xl py-3 font-semibold text-sm bg-purple-700 hover:bg-purple-800 text-white transition"
                                        >
                                            Open Workspace
                                            <ExternalLink size={16} />
                                        </Link>
                                    ) : (
                                        <div className="mt-5 rounded-xl bg-orange-50 border border-orange-100 p-3">
                                            <p className="text-xs font-semibold text-orange-700">
                                                Workspace is not available yet.
                                            </p>
                                            <p className="text-xs text-orange-600 mt-1">
                                                Please contact support if this continues.
                                            </p>
                                        </div>
                                    )}

                                </article>
                            );
                        })}

                    </div>
                )}

            </section>

            {/* Refresh */}
            <div className="flex justify-end">
                <button
                    onClick={fetchProjects}
                    disabled={loading}
                    className="inline-flex items-center gap-2 text-sm text-purple-700 font-semibold"
                >
                    <RefreshCw
                        size={15}
                        className={loading ? "animate-spin" : ""}
                    />
                    Refresh Projects
                </button>
            </div>

        </main>
    );
}

export default MyProjects;