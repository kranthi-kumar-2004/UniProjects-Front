import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Search,
    LoaderCircle,
    AlertCircle,
    Sparkles,
    ArrowRight,
    FolderOpen
} from "lucide-react";

import api from "../services/api";

function Projects({ initialCategory = "" }) {
    const [projects, setProjects] = useState([]);
    const [myProjects, setMyProjects] = useState([]);

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [selectedType, setSelectedType] = useState("");

    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Update category when navigating between category routes
    useEffect(() => {
        setSelectedCategory(initialCategory || "");
        setCurrentPage(0);
    }, [initialCategory]);

    // Fetch projects and purchased projects
    const fetchProjects = async () => {
        try {
            setLoading(true);
            setError("");

            const [projectsResult, purchasesResult] =
                await Promise.allSettled([
                    api.get("/projects", {
                        params: {
                            keyword: search || undefined,
                            category: selectedCategory || undefined,
                            projectType: selectedType || undefined,
                            page: currentPage,
                            size: 12
                        }
                    }),

                    api.get("/purchases/my-projects")
                ]);

            // Projects response
            if (projectsResult.status === "fulfilled") {
                const data = projectsResult.value.data;

                setProjects(data.content || []);
                setTotalPages(data.totalPages || 0);
                setTotalElements(data.totalElements || 0);
            } else {
                throw projectsResult.reason;
            }

            // Purchased projects response
            if (purchasesResult.status === "fulfilled") {
                setMyProjects(
                    Array.isArray(purchasesResult.value.data)
                        ? purchasesResult.value.data
                        : []
                );
            } else {
                console.error(
                    "Unable to load purchased projects:",
                    purchasesResult.reason
                );

                setMyProjects([]);
            }

        } catch (err) {
            console.error("Projects loading error:", err);

            setProjects([]);
            setTotalPages(0);
            setTotalElements(0);

            setError(
                err.response?.data?.message ||
                "Unable to load projects. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, [search, selectedCategory, selectedType, currentPage]);

    // Check whether the user already purchased this project
    const getPurchasedProject = (projectId) => {
        return myProjects.find(
            (item) => Number(item.projectId) === Number(projectId)
        );
    };

    const formatLabel = (value) => {
        if (!value) return "";

        return value
            .replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, char => char.toUpperCase());
    };

    // Workspace navigation
    const getWorkspaceLink = (purchasedProject) => {
        if (purchasedProject?.workspaceId) {
            return `/workspace/${purchasedProject.workspaceId}`;
        }

        return "/my-projects";
    };

    return (
        <main className="min-h-screen overflow-x-hidden bg-gray-50 px-4 py-8 sm:px-6">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-6">

                    <p className="text-sm font-semibold text-purple-600">
                        UNIPROJECTS
                    </p>

                    <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                        {selectedCategory
                            ? `${formatLabel(selectedCategory)} Projects`
                            : "Explore Projects"}
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Discover projects built for your academic requirements.
                    </p>

                    {/* Custom Project */}
                    <div className="mt-5">

                        <Link
                            to="/custom-project"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-purple-800 sm:w-auto"
                        >
                            <Sparkles size={18} />
                            Request a Custom Project
                            <ArrowRight size={17} />
                        </Link>

                        <p className="mt-2 text-xs text-gray-500">
                            Have a unique idea? Tell us your requirements
                            and let our team build it for you.
                        </p>

                    </div>

                </div>

                {/* Search and Filters */}
                <div className="mb-7 grid gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:grid-cols-3">

                    {/* Search */}
                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(0);
                            }}
                            placeholder="Search projects..."
                            className="h-12 w-full rounded-xl border border-gray-200 pl-10 pr-3 text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                        />

                    </div>

                    {/* Category */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => {
                            setSelectedCategory(e.target.value);
                            setCurrentPage(0);
                        }}
                        className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-purple-500"
                    >
                        <option value="">All Categories</option>
                        <option value="AI_ML">AI & ML</option>
                        <option value="WEB_DEVELOPMENT">Web Development</option>
                        <option value="APP_DEVELOPMENT">App Development</option>
                        <option value="DATA_SCIENCE">Data Science</option>
                        <option value="JAVA">Java</option>
                    </select>

                    {/* Project Type */}
                    <select
                        value={selectedType}
                        onChange={(e) => {
                            setSelectedType(e.target.value);
                            setCurrentPage(0);
                        }}
                        className="h-12 w-full rounded-xl border border-gray-200 bg-white px-3 text-sm outline-none focus:border-purple-500"
                    >
                        <option value="">All Project Types</option>
                        <option value="READY_MADE">Ready Made</option>
                        <option value="CUSTOM">Custom</option>
                    </select>

                </div>

                {/* Results Count */}
                <div className="mb-5 flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                        {totalElements} projects found
                    </p>
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex min-h-52 items-center justify-center">
                        <LoaderCircle
                            size={35}
                            className="animate-spin text-purple-600"
                        />
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                {/* Empty State */}
                {!loading && !error && projects.length === 0 && (
                    <div className="rounded-2xl border border-gray-100 bg-white px-5 py-16 text-center">

                        <h2 className="text-lg font-bold text-gray-800">
                            No projects found
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Try changing your search or filters.
                        </p>

                        <Link
                            to="/custom-project"
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white"
                        >
                            Request a Custom Project
                            <ArrowRight size={17} />
                        </Link>

                    </div>
                )}

                {/* Projects Grid */}
                {!loading && !error && projects.length > 0 && (

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {projects.map((project) => {

                            const purchasedProject =
                                getPurchasedProject(project.id);

                            const alreadyPurchased = Boolean(purchasedProject);

                            return (

                                <article
                                    key={project.id}
                                    className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >

                                    {/* Thumbnail */}
                                    {project.thumbnailUrl ? (

                                        <img
                                            src={project.thumbnailUrl}
                                            alt={project.projectTitle}
                                            className="h-48 w-full object-cover"
                                        />

                                    ) : (

                                        <div className="flex h-48 items-center justify-center bg-purple-50 text-purple-400">
                                            <FolderOpen size={48} />
                                        </div>

                                    )}

                                    <div className="p-5">

                                        {/* Category and Difficulty */}
                                        <div className="mb-3 flex flex-wrap gap-2">

                                            {project.category && (
                                                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                                                    {formatLabel(project.category)}
                                                </span>
                                            )}

                                            {project.difficultyLevel && (
                                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                                    {formatLabel(project.difficultyLevel)}
                                                </span>
                                            )}

                                            {alreadyPurchased && (
                                                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                    Purchased
                                                </span>
                                            )}

                                        </div>

                                        {/* Title */}
                                        <h2 className="text-lg font-bold text-gray-900">
                                            {project.projectTitle}
                                        </h2>

                                        {/* Description */}
                                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-500">
                                            {project.shortDescription ||
                                                project.description ||
                                                "Explore this project and its features."}
                                        </p>

                                        {/* Technologies */}
                                        {project.technologies?.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-2">

                                                {project.technologies
                                                    .slice(0, 3)
                                                    .map((technology, index) => (

                                                        <span
                                                            key={`${technology}-${index}`}
                                                            className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600"
                                                        >
                                                            {technology}
                                                        </span>

                                                    ))}

                                            </div>
                                        )}

                                        {/* Footer */}
                                        <div className="mt-5 border-t border-gray-100 pt-4">

                                            {alreadyPurchased ? (

                                                <Link
                                                    to={getWorkspaceLink(purchasedProject)}
                                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                                                >
                                                    <FolderOpen size={17} />
                                                    {purchasedProject.workspaceId
                                                        ? "Go to Workspace"
                                                        : "View My Projects"}
                                                    <ArrowRight size={16} />
                                                </Link>

                                            ) : (

                                                <div className="flex items-center justify-between gap-3">

                                                    <span
                                                        className={`text-xs font-semibold ${
                                                            project.available
                                                                ? "text-green-600"
                                                                : "text-red-500"
                                                        }`}
                                                    >
                                                        {project.available
                                                            ? "Available"
                                                            : "Unavailable"}
                                                    </span>

                                                    <Link
                                                        to={`/projects/${project.id}`}
                                                        className="inline-flex items-center gap-2 rounded-xl bg-purple-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-purple-800"
                                                    >
                                                        View Details
                                                        <ArrowRight size={16} />
                                                    </Link>

                                                </div>

                                            )}

                                        </div>

                                    </div>

                                </article>

                            );

                        })}

                    </div>

                )}

                {/* Pagination */}
                {!loading && totalPages > 1 && (

                    <div className="mt-9 flex items-center justify-center gap-3">

                        <button
                            disabled={currentPage === 0}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="text-sm font-medium text-gray-600">
                            Page {currentPage + 1} of {totalPages}
                        </span>

                        <button
                            disabled={currentPage >= totalPages - 1}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-40"
                        >
                            Next
                        </button>

                    </div>

                )}

            </div>

        </main>
    );
}

export default Projects;