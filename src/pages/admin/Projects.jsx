import { useEffect, useMemo, useState } from "react";
import {
    Search, Plus, RefreshCw, Edit, Trash2, Eye, X,
    ChevronLeft, ChevronRight, Loader2, FolderKanban,
    CheckCircle2, XCircle, Star, ExternalLink
} from "lucide-react";

import api from "../../services/api";

const initialForm = {
    projectTitle: "",
    slug: "",
    shortDescription: "",
    description: "",
    projectType: "READY_MADE",
    category: "",
    difficultyLevel: "BEGINNER",
    developmentType: "ALREADY_DEVELOPED",
    expectedDeliveryDays: "",
    price: "",
    thumbnailUrl: "",
    demoUrl: "",
    githubUrl: "",
    available: true,
    featured: false,
    technologies: []
};

const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value || 0);

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [projectType, setProjectType] = useState("ALL");
    const [availability, setAvailability] = useState("ALL");

    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [formModal, setFormModal] = useState(false);
    const [detailsModal, setDetailsModal] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [selectedProject, setSelectedProject] = useState(null);

    const [form, setForm] = useState(initialForm);
    const [technologyInput, setTechnologyInput] = useState("");

    const pageSize = 12;

    const fetchProjects = async (showRefresh = false, requestedPage = page) => {
        try {
            if (showRefresh) setRefreshing(true);
            else setLoading(true);

            setError("");

            const params = {
                page: requestedPage,
                size: pageSize,
                sort: "createdAt,desc"
            };

            if (search.trim()) params.keyword = search.trim();
            if (projectType !== "ALL") params.projectType = projectType;

            if (availability !== "ALL") {
                params.available = availability === "AVAILABLE";
            }

            const response = await api.get("/projects", { params });
            const data = response.data;

            setProjects(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || 0);
            setPage(data.number ?? requestedPage);
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                "Unable to load projects. Please try again."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        const timeout = setTimeout(() => fetchProjects(false, 0), 400);
        return () => clearTimeout(timeout);
    }, [search, projectType, availability]);

    const stats = useMemo(() => ({
        available: projects.filter((p) => p.available).length,
        unavailable: projects.filter((p) => !p.available).length,
        featured: projects.filter((p) => p.featured).length
    }), [projects]);

    const updateForm = (field, value) => {
        setForm((previous) => ({
            ...previous,
            [field]: value
        }));
    };

    const openCreateModal = () => {
        setEditingProject(null);
        setForm(initialForm);
        setTechnologyInput("");
        setFormModal(true);
    };

    const openEditModal = (project) => {
        setEditingProject(project);

        setForm({
            projectTitle: project.projectTitle || "",
            slug: project.slug || "",
            shortDescription: project.shortDescription || "",
            description: project.description || "",
            projectType: project.projectType || "READY_MADE",
            category: project.category || "",
            difficultyLevel: project.difficultyLevel || "BEGINNER",
            developmentType: project.developmentType || "ALREADY_DEVELOPED",
            expectedDeliveryDays: project.expectedDeliveryDays ?? "",
            price: project.price ?? "",
            thumbnailUrl: project.thumbnailUrl || "",
            demoUrl: project.demoUrl || "",
            githubUrl: project.githubUrl || "",
            available: project.available,
            featured: project.featured,
            technologies: project.technologies || []
        });

        setTechnologyInput("");
        setFormModal(true);
    };

    const addTechnology = () => {
        const value = technologyInput.trim();
        if (!value) return;

        if (form.technologies.some(
            (tech) => tech.toLowerCase() === value.toLowerCase()
        )) {
            setTechnologyInput("");
            return;
        }

        updateForm("technologies", [...form.technologies, value]);
        setTechnologyInput("");
    };

    const removeTechnology = (technology) => {
        updateForm(
            "technologies",
            form.technologies.filter((tech) => tech !== technology)
        );
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.projectTitle.trim()) {
            alert("Project title is required.");
            return;
        }

        if (!form.price || Number(form.price) <= 0) {
            alert("Enter a valid project price.");
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                ...form,
                expectedDeliveryDays: form.expectedDeliveryDays
                    ? Number(form.expectedDeliveryDays)
                    : null,
                price: Number(form.price),
                technologies: form.technologies
            };

            if (editingProject) {
                await api.put(`/projects/${editingProject.id}`, payload);
            } else {
                await api.post("/projects", payload);
            }

            setFormModal(false);
            await fetchProjects(false, editingProject ? page : 0);

            alert(
                editingProject
                    ? "Project updated successfully."
                    : "Project created successfully."
            );
        } catch (err) {
            console.error(err);
            alert(
                err.response?.data?.message ||
                "Unable to save project."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (project) => {
        const confirmed = window.confirm(
            `Are you sure you want to make "${project.projectTitle}" unavailable?`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/projects/${project.id}`);
            await fetchProjects(true, page);
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to delete project."
            );
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage < 0 || newPage >= totalPages) return;
        fetchProjects(false, newPage);
    };

    return (
        <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Project Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Create, update and manage your project collection.
                    </p>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => fetchProjects(true, page)}
                        disabled={refreshing}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-100 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={refreshing ? "animate-spin" : ""}
                        />
                        <span className="hidden sm:inline">Refresh</span>
                    </button>

                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
                    >
                        <Plus size={18} />
                        Add Project
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <StatCard
                    title="Total Projects"
                    value={totalElements}
                    icon={FolderKanban}
                    color="bg-blue-50 text-blue-600"
                />
                <StatCard
                    title="Available on Page"
                    value={stats.available}
                    icon={CheckCircle2}
                    color="bg-emerald-50 text-emerald-600"
                />
                <StatCard
                    title="Unavailable on Page"
                    value={stats.unavailable}
                    icon={XCircle}
                    color="bg-red-50 text-red-600"
                />
                <StatCard
                    title="Featured on Page"
                    value={stats.featured}
                    icon={Star}
                    color="bg-amber-50 text-amber-600"
                />
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search projects, categories, technologies..."
                            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 md:w-48"
                    >
                        <option value="ALL">All Project Types</option>
                        <option value="READY_MADE">Ready Made</option>
                        <option value="CUSTOM">Custom</option>
                    </select>

                    <select
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 md:w-44"
                    >
                        <option value="ALL">All Availability</option>
                        <option value="AVAILABLE">Available</option>
                        <option value="UNAVAILABLE">Unavailable</option>
                    </select>
                </div>

                <p className="mt-3 text-xs text-gray-500">
                    {totalElements} projects found
                </p>
            </div>

            {error && (
                <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
                    {error}
                    <button
                        onClick={() => fetchProjects()}
                        className="font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {loading ? (
                <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                        <Loader2 size={20} className="animate-spin" />
                        Loading projects...
                    </div>
                </div>
            ) : projects.length === 0 ? (
                <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white text-center">
                    <FolderKanban size={38} className="text-gray-300" />
                    <h3 className="mt-3 font-semibold text-gray-800">
                        No projects found
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Add a new project or change your filters.
                    </p>
                    <button
                        onClick={openCreateModal}
                        className="mt-4 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                    >
                        Add Project
                    </button>
                </div>
            ) : (
                <>
                    <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:block">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] text-left">
                                <thead className="border-b border-gray-100 bg-gray-50">
                                    <tr>
                                        {[
                                            "Project",
                                            "Category",
                                            "Technologies",
                                            "Type",
                                            "Price",
                                            "Status",
                                            "Actions"
                                        ].map((heading) => (
                                            <th
                                                key={heading}
                                                className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-gray-500"
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {projects.map((project) => (
                                        <tr
                                            key={project.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <ProjectThumbnail project={project} />
                                                    <div className="max-w-52">
                                                        <p className="truncate font-semibold text-gray-800">
                                                            {project.projectTitle}
                                                        </p>
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            ID: {project.id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-600">
                                                {project.category || "—"}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex max-w-52 flex-wrap gap-1">
                                                    {(project.technologies || []).slice(0, 2).map((tech) => (
                                                        <span
                                                            key={tech}
                                                            className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600"
                                                        >
                                                            {tech}
                                                        </span>
                                                    ))}
                                                    {(project.technologies || []).length > 2 && (
                                                        <span className="text-xs text-gray-500">
                                                            +{project.technologies.length - 2}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span className="rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700">
                                                    {(project.projectType || "").replaceAll("_", " ")}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                                                {formatCurrency(project.price)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <AvailabilityBadge available={project.available} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <ActionButtons
                                                    onView={() => {
                                                        setSelectedProject(project);
                                                        setDetailsModal(true);
                                                    }}
                                                    onEdit={() => openEditModal(project)}
                                                    onDelete={() => handleDelete(project)}
                                                />
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                            >
                                <div className="flex gap-3 p-4">
                                    <ProjectThumbnail project={project} large />

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="text-xs font-semibold text-gray-400">
                                                #{project.id}
                                            </span>
                                            {project.featured && (
                                                <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-700">
                                                    <Star size={11} />
                                                    Featured
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="mt-1 break-words font-semibold text-gray-900">
                                            {project.projectTitle}
                                        </h3>
                                        <p className="mt-1 text-xs text-gray-500">
                                            {project.category || "Uncategorized"}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 border-y border-gray-100 bg-gray-50 px-4 py-3">
                                    <div>
                                        <p className="text-xs text-gray-400">Price</p>
                                        <p className="mt-1 text-sm font-bold text-gray-800">
                                            {formatCurrency(project.price)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400">Project Type</p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {(project.projectType || "").replaceAll("_", " ")}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5 px-4 py-3">
                                    {(project.technologies || []).slice(0, 4).map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-700"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
                                    <AvailabilityBadge available={project.available} />
                                    <ActionButtons
                                        onView={() => {
                                            setSelectedProject(project);
                                            setDetailsModal(true);
                                        }}
                                        onEdit={() => openEditModal(project)}
                                        onDelete={() => handleDelete(project)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {!loading && totalPages > 1 && (
                <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 sm:flex-row">
                    <p className="text-sm text-gray-500">
                        Page {page + 1} of {totalPages}
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => handlePageChange(page - 1)}
                            disabled={page === 0}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                        >
                            <ChevronLeft size={18} />
                        </button>

                        <span className="px-3 text-sm font-semibold text-gray-700">
                            {page + 1} / {totalPages}
                        </span>

                        <button
                            onClick={() => handlePageChange(page + 1)}
                            disabled={page >= totalPages - 1}
                            className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50 disabled:opacity-40"
                        >
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            )}

            {formModal && (
                <Modal
                    title={editingProject ? "Update Project" : "Create New Project"}
                    onClose={() => setFormModal(false)}
                    wide
                >
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FormField label="Project Title" required>
                                <input
                                    required
                                    value={form.projectTitle}
                                    onChange={(e) => updateForm("projectTitle", e.target.value)}
                                    placeholder="Enter project title"
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="Slug">
                                <input
                                    value={form.slug}
                                    onChange={(e) => updateForm("slug", e.target.value)}
                                    placeholder="Leave empty to generate automatically"
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="Category" required>
                                <input
                                    required
                                    value={form.category}
                                    onChange={(e) => updateForm("category", e.target.value)}
                                    placeholder="e.g. Artificial Intelligence"
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="Project Type" required>
                                <select
                                    value={form.projectType}
                                    onChange={(e) => updateForm("projectType", e.target.value)}
                                    className="input-field"
                                >
                                    <option value="READY_MADE">Ready Made</option>
                                    <option value="CUSTOM">Custom</option>
                                </select>
                            </FormField>

                            <FormField label="Difficulty Level">
                                <select
                                    value={form.difficultyLevel}
                                    onChange={(e) => updateForm("difficultyLevel", e.target.value)}
                                    className="input-field"
                                >
                                    <option value="BEGINNER">Beginner</option>
                                    <option value="INTERMEDIATE">Intermediate</option>
                                    <option value="ADVANCED">Advanced</option>
                                </select>
                            </FormField>

                            <FormField label="Development Type">
                                <select
                                    value={form.developmentType}
                                    onChange={(e) => updateForm("developmentType", e.target.value)}
                                    className="input-field"
                                >
                                    <option value="ALREADY_DEVELOPED">Already Developed</option>
                                    <option value="DEVELOPED_FOR_STUDENT">Developed for Student</option>
                                </select>
                            </FormField>

                            <FormField label="Price (₹)" required>
                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    required
                                    value={form.price}
                                    onChange={(e) => updateForm("price", e.target.value)}
                                    placeholder="Enter price"
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="Expected Delivery (Days)">
                                <input
                                    type="number"
                                    min="1"
                                    value={form.expectedDeliveryDays}
                                    onChange={(e) => updateForm("expectedDeliveryDays", e.target.value)}
                                    placeholder="e.g. 7"
                                    className="input-field"
                                />
                            </FormField>
                        </div>

                        <FormField label="Short Description" required>
                            <textarea
                                required
                                rows="2"
                                value={form.shortDescription}
                                onChange={(e) => updateForm("shortDescription", e.target.value)}
                                placeholder="Write a short project summary"
                                className="input-field resize-none"
                            />
                        </FormField>

                        <FormField label="Full Description">
                            <textarea
                                rows="4"
                                value={form.description}
                                onChange={(e) => updateForm("description", e.target.value)}
                                placeholder="Describe the project, features and workflow..."
                                className="input-field resize-none"
                            />
                        </FormField>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Technologies
                            </label>

                            <div className="flex gap-2">
                                <input
                                    value={technologyInput}
                                    onChange={(e) => setTechnologyInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            addTechnology();
                                        }
                                    }}
                                    placeholder="Enter technology"
                                    className="input-field flex-1"
                                />

                                <button
                                    type="button"
                                    onClick={addTechnology}
                                    className="rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white hover:bg-indigo-700"
                                >
                                    Add
                                </button>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {form.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700"
                                    >
                                        {tech}
                                        <button
                                            type="button"
                                            onClick={() => removeTechnology(tech)}
                                            className="hover:text-red-600"
                                        >
                                            <X size={13} />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <FormField label="Thumbnail URL">
                                <input
                                    value={form.thumbnailUrl}
                                    onChange={(e) => updateForm("thumbnailUrl", e.target.value)}
                                    placeholder="https://..."
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="Demo URL">
                                <input
                                    value={form.demoUrl}
                                    onChange={(e) => updateForm("demoUrl", e.target.value)}
                                    placeholder="https://..."
                                    className="input-field"
                                />
                            </FormField>

                            <FormField label="GitHub URL">
                                <input
                                    value={form.githubUrl}
                                    onChange={(e) => updateForm("githubUrl", e.target.value)}
                                    placeholder="https://github.com/..."
                                    className="input-field"
                                />
                            </FormField>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <ToggleField
                                title="Available"
                                description="Allow students to view and purchase this project."
                                checked={form.available}
                                onChange={(value) => updateForm("available", value)}
                            />

                            <ToggleField
                                title="Featured"
                                description="Highlight this project in featured sections."
                                checked={form.featured}
                                onChange={(value) => updateForm("featured", value)}
                            />
                        </div>

                        <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setFormModal(false)}
                                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                            >
                                {submitting && (
                                    <Loader2 size={16} className="animate-spin" />
                                )}
                                {editingProject ? "Save Changes" : "Create Project"}
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {detailsModal && selectedProject && (
                <Modal
                    title="Project Details"
                    onClose={() => setDetailsModal(false)}
                    wide
                >
                    <div className="space-y-5">
                        {selectedProject.thumbnailUrl && (
                            <img
                                src={selectedProject.thumbnailUrl}
                                alt={selectedProject.projectTitle}
                                className="h-48 w-full rounded-xl object-cover"
                            />
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">
                                    {selectedProject.projectTitle}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Project ID: #{selectedProject.id}
                                </p>
                            </div>
                            <AvailabilityBadge available={selectedProject.available} />
                        </div>

                        <p className="text-sm leading-6 text-gray-600">
                            {selectedProject.shortDescription}
                        </p>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            <DetailBox label="Price" value={formatCurrency(selectedProject.price)} />
                            <DetailBox label="Category" value={selectedProject.category} />
                            <DetailBox label="Project Type" value={selectedProject.projectType?.replaceAll("_", " ")} />
                            <DetailBox label="Difficulty" value={selectedProject.difficultyLevel} />
                            <DetailBox label="Development" value={selectedProject.developmentType?.replaceAll("_", " ")} />
                            <DetailBox
                                label="Delivery"
                                value={
                                    selectedProject.expectedDeliveryDays
                                        ? `${selectedProject.expectedDeliveryDays} days`
                                        : "Not specified"
                                }
                            />
                        </div>

                        <div>
                            <h4 className="mb-2 text-sm font-semibold text-gray-800">
                                Technologies
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {(selectedProject.technologies || []).map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {selectedProject.description && (
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-gray-800">
                                    Full Description
                                </h4>
                                <p className="whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                                    {selectedProject.description}
                                </p>
                            </div>
                        )}

                        <div className="flex flex-wrap gap-3">
                            {selectedProject.demoUrl && (
                                <ExternalLinkButton
                                    href={selectedProject.demoUrl}
                                    label="Live Demo"
                                />
                            )}
                            {selectedProject.githubUrl && (
                                <ExternalLinkButton
                                    href={selectedProject.githubUrl}
                                    label="GitHub"
                                />
                            )}
                        </div>

                        <div className="flex justify-end border-t border-gray-100 pt-4">
                            <button
                                onClick={() => {
                                    setDetailsModal(false);
                                    openEditModal(selectedProject);
                                }}
                                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                            >
                                <Edit size={15} />
                                Edit Project
                            </button>
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className={`inline-flex rounded-xl p-2.5 ${color}`}>
                <Icon size={20} />
            </div>
            <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                {title}
            </p>
        </div>
    );
}

function ProjectThumbnail({ project, large = false }) {
    return (
        <div className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100 ${large ? "h-20 w-20" : "h-12 w-12"}`}>
            {project.thumbnailUrl ? (
                <img
                    src={project.thumbnailUrl}
                    alt=""
                    className="h-full w-full object-cover"
                />
            ) : (
                <FolderKanban className="text-gray-400" size={large ? 28 : 20} />
            )}
        </div>
    );
}

function AvailabilityBadge({ available }) {
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
            available
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
        }`}>
            {available ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
            {available ? "Available" : "Unavailable"}
        </span>
    );
}

function ActionButtons({ onView, onEdit, onDelete }) {
    return (
        <div className="flex items-center gap-1.5">
            <button
                onClick={onView}
                title="View details"
                className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
            >
                <Eye size={15} />
            </button>
            <button
                onClick={onEdit}
                title="Edit project"
                className="rounded-lg bg-indigo-50 p-2 text-indigo-600 hover:bg-indigo-100"
            >
                <Edit size={15} />
            </button>
            <button
                onClick={onDelete}
                title="Make unavailable"
                className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
            >
                <Trash2 size={15} />
            </button>
        </div>
    );
}

function FormField({ label, required, children }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
                {required && <span className="ml-1 text-red-500">*</span>}
            </label>
            {children}
        </div>
    );
}

function ToggleField({ title, description, checked, onChange }) {
    return (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-4">
            <div>
                <p className="text-sm font-semibold text-gray-800">{title}</p>
                <p className="mt-1 text-xs leading-5 text-gray-500">
                    {description}
                </p>
            </div>

            <button
                type="button"
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    checked ? "bg-indigo-600" : "bg-gray-300"
                }`}
            >
                <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    checked ? "left-6" : "left-1"
                }`} />
            </button>
        </div>
    );
}

function DetailBox({ label, value }) {
    return (
        <div className="rounded-xl bg-gray-50 p-3">
            <p className="text-xs text-gray-400">{label}</p>
            <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                {value || "—"}
            </p>
        </div>
    );
}

function ExternalLinkButton({ href, label }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-50"
        >
            <ExternalLink size={14} />
            {label}
        </a>
    );
}

function Modal({ title, children, onClose, wide = false }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className={`max-h-[94vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6 ${wide ? "max-w-3xl" : "max-w-xl"}`}>
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-bold text-gray-900">
                        {title}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

export default Projects;