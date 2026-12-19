import { useCallback, useEffect, useState } from "react";
import {
    LayoutDashboard,
    FolderKanban,
    BookOpen,
    Flag,
    MessageCircle,
    Plus,
    RefreshCw,
    ExternalLink,
    CheckCircle2,
    Clock,
    Send,
    X,
    CalendarDays,
    FileText,
    Link as LinkIcon,
    Loader2,
    Search,
    AlertCircle
} from "lucide-react";

import api from "../../services/api";

const AdminWorkspaces = () => {
    const [workspaces, setWorkspaces] = useState([]);
    const [selected, setSelected] = useState(null);

    const [resources, setResources] = useState([]);
    const [milestones, setMilestones] = useState([]);
    const [messages, setMessages] = useState([]);

    const [activeTab, setActiveTab] = useState("overview");
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [detailsLoading, setDetailsLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showResourceForm, setShowResourceForm] = useState(false);
    const [showMilestoneForm, setShowMilestoneForm] = useState(false);

    const [resourceForm, setResourceForm] = useState({
        title: "",
        description: "",
        resourceUrl: "",
        resourceType: "DOCUMENT"
    });

    const [milestoneForm, setMilestoneForm] = useState({
        title: "",
        description: "",
        dueDate: ""
    });

    const [messageInput, setMessageInput] = useState("");

    // ==========================================
    // FETCH ALL WORKSPACES
    // ==========================================

    const fetchWorkspaces = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get(
                "/workspaces/admin/all-workspaces"
            );

            const data = response.data || [];

            setWorkspaces(data);

            if (selected) {
                const updated = data.find(
                    item => item.workspaceId === selected.workspaceId
                );

                if (updated) {
                    setSelected(updated);
                }
            }
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                "Unable to load workspaces."
            );
        } finally {
            setLoading(false);
        }
    }, [selected]);

    useEffect(() => {
        fetchWorkspaces();
    }, []);

    // ==========================================
    // FETCH SELECTED WORKSPACE DETAILS
    // ==========================================

    const fetchWorkspaceDetails = useCallback(async (workspaceId) => {
        if (!workspaceId) return;

        try {
            setDetailsLoading(true);
            setError("");

            const [resourceResponse, milestoneResponse, messageResponse] =
                await Promise.all([
                    api.get(
                        `/workspaces/admin/${workspaceId}/resources`
                    ),
                    api.get(
                        `/workspaces/admin/${workspaceId}/milestones`
                    ),
                    api.get(
                        `/workspaces/${workspaceId}/messages`
                    )
                ]);

            setResources(resourceResponse.data || []);
            setMilestones(milestoneResponse.data || []);
            setMessages(messageResponse.data || []);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to load workspace details."
            );
        } finally {
            setDetailsLoading(false);
        }
    }, []);

    const selectWorkspace = (workspace) => {
        setSelected(workspace);
        setActiveTab("overview");

        setResources([]);
        setMilestones([]);
        setMessages([]);

        fetchWorkspaceDetails(workspace.workspaceId);
    };

    // ==========================================
    // ADD RESOURCE
    // ==========================================

    const handleAddResource = async (e) => {
        e.preventDefault();

        if (!selected) return;

        try {
            setSubmitting(true);
            setError("");

            await api.post(
                `/workspaces/admin/${selected.workspaceId}/resources`,
                resourceForm
            );

            setSuccess("Resource added successfully.");

            setResourceForm({
                title: "",
                description: "",
                resourceUrl: "",
                resourceType: "DOCUMENT"
            });

            setShowResourceForm(false);

            await fetchWorkspaceDetails(selected.workspaceId);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to add resource."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // ==========================================
    // ADD MILESTONE
    // ==========================================

    const handleAddMilestone = async (e) => {
        e.preventDefault();

        if (!selected) return;

        try {
            setSubmitting(true);
            setError("");

            await api.post(
                `/workspaces/admin/${selected.workspaceId}/milestones`,
                milestoneForm
            );

            setSuccess("Milestone created successfully.");

            setMilestoneForm({
                title: "",
                description: "",
                dueDate: ""
            });

            setShowMilestoneForm(false);

            await fetchWorkspaceDetails(selected.workspaceId);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to create milestone."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // ==========================================
    // UPDATE MILESTONE
    // ==========================================

    const toggleMilestone = async (milestone) => {
        try {
            setError("");

            await api.patch(
                `/workspaces/admin/milestones/${milestone.id}`,
                null,
                {
                    params: {
                        completed: !milestone.completed
                    }
                }
            );

            setSuccess("Milestone updated.");

            await fetchWorkspaceDetails(selected.workspaceId);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to update milestone."
            );
        }
    };

    // ==========================================
    // SEND MESSAGE
    // ==========================================

    const handleSendMessage = async (e) => {
        e.preventDefault();

        if (!messageInput.trim() || !selected) return;

        try {
            setSubmitting(true);
            setError("");

            await api.post(
                `/workspaces/${selected.workspaceId}/messages`,
                {
                    message: messageInput.trim()
                }
            );

            setMessageInput("");

            await fetchWorkspaceDetails(selected.workspaceId);

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Unable to send message."
            );
        } finally {
            setSubmitting(false);
        }
    };

    // ==========================================
    // HELPERS
    // ==========================================

    const filteredWorkspaces = workspaces.filter(workspace =>
        workspace.projectTitle?.toLowerCase().includes(search.toLowerCase()) ||
        workspace.status?.toLowerCase().includes(search.toLowerCase()) ||
        workspace.workspaceStatus?.toLowerCase().includes(search.toLowerCase())
    );

    const completedMilestones = milestones.filter(
        item => item.completed
    ).length;

    const formatDate = (date) => {
        if (!date) return "Not specified";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    const getStatusStyle = (status) => {
        const value = status?.toUpperCase();

        if (value === "COMPLETED") {
            return "bg-green-50 text-green-700";
        }

        if (value === "IN_PROGRESS" || value === "ACTIVE") {
            return "bg-blue-50 text-blue-700";
        }

        if (value === "CANCELLED") {
            return "bg-red-50 text-red-700";
        }

        return "bg-amber-50 text-amber-700";
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
        );
    }

    // ==========================================
    // MAIN PAGE
    // ==========================================

    return (
        <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

            {/* HEADER */}

            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
                        <LayoutDashboard size={17} />
                        Admin Dashboard
                    </div>

                    <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                        Workspace Management
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage student projects, resources, milestones and messages.
                    </p>
                </div>

                <button
                    onClick={fetchWorkspaces}
                    className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>

            </div>

            {/* ALERTS */}

            {error && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                    <span>{success}</span>
                    <button onClick={() => setSuccess("")}>
                        <X size={17} />
                    </button>
                </div>
            )}

            {/* STATISTICS */}

            <div className="mb-7 grid grid-cols-2 gap-3 lg:grid-cols-4">

                <StatCard
                    title="Total Workspaces"
                    value={workspaces.length}
                    icon={FolderKanban}
                />

                <StatCard
                    title="Active Projects"
                    value={workspaces.filter(
                        item => item.status === "IN_PROGRESS"
                    ).length}
                    icon={Clock}
                />

                <StatCard
                    title="Completed Projects"
                    value={workspaces.filter(
                        item => item.status === "COMPLETED"
                    ).length}
                    icon={CheckCircle2}
                />

                <StatCard
                    title="Total Resources"
                    value={workspaces.length === 0 ? 0 : resources.length}
                    icon={BookOpen}
                />

            </div>

            {/* WORKSPACE LIST */}

            {!selected ? (

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

                    <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Student Workspaces
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Select a workspace to manage its contents.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search workspaces..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                    </div>

                    {filteredWorkspaces.length === 0 ? (

                        <div className="py-16 text-center">
                            <FolderKanban
                                size={40}
                                className="mx-auto text-slate-300"
                            />

                            <p className="mt-4 font-semibold text-slate-700">
                                No workspaces found
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Workspaces will appear here when projects are assigned.
                            </p>
                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                            {filteredWorkspaces.map(workspace => (

                                <button
                                    key={workspace.workspaceId}
                                    onClick={() => selectWorkspace(workspace)}
                                    className="rounded-2xl border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:shadow-md"
                                >

                                    <div className="flex items-start gap-3">

                                        {workspace.thumbnailUrl ? (
                                            <img
                                                src={workspace.thumbnailUrl}
                                                alt=""
                                                className="h-14 w-14 rounded-xl object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                <FolderKanban size={25} />
                                            </div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate font-bold text-slate-900">
                                                {workspace.projectTitle}
                                            </h3>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Workspace #{workspace.workspaceId}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="mt-5 flex items-center justify-between gap-2">

                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(workspace.status)}`}>
                                            {workspace.status?.replaceAll("_", " ")}
                                        </span>

                                        <span className="flex items-center gap-1 text-sm font-semibold text-blue-600">
                                            Manage
                                            <ExternalLink size={15} />
                                        </span>

                                    </div>

                                    <p className="mt-4 text-xs text-slate-500">
                                        Created {formatDate(workspace.createdAt)}
                                    </p>

                                </button>

                            ))}

                        </div>

                    )}

                </div>

            ) : (

                /* SELECTED WORKSPACE */

                <div>

                    <button
                        onClick={() => {
                            setSelected(null);
                            setActiveTab("overview");
                            setError("");
                            setSuccess("");
                        }}
                        className="mb-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                        ← Back to all workspaces
                    </button>

                    {/* WORKSPACE HEADER */}

                    <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                            {selected.thumbnailUrl && (
                                <img
                                    src={selected.thumbnailUrl}
                                    alt=""
                                    className="h-16 w-16 rounded-xl object-cover"
                                />
                            )}

                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                                    Workspace #{selected.workspaceId}
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                                    {selected.projectTitle}
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Created {formatDate(selected.createdAt)}
                                </p>
                            </div>

                            <span className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(selected.status)}`}>
                                {selected.status?.replaceAll("_", " ")}
                            </span>

                        </div>

                    </div>

                    {/* TABS */}

                    <div className="mb-6 flex gap-2 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">

                        {[
                            { id: "overview", label: "Overview", icon: LayoutDashboard },
                            { id: "resources", label: "Resources", icon: BookOpen },
                            { id: "milestones", label: "Milestones", icon: Flag },
                            { id: "messages", label: "Messages", icon: MessageCircle }
                        ].map(tab => {
                            const Icon = tab.icon;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                                        activeTab === tab.id
                                            ? "bg-blue-600 text-white"
                                            : "text-slate-600 hover:bg-slate-100"
                                    }`}
                                >
                                    <Icon size={17} />
                                    {tab.label}
                                </button>
                            );
                        })}

                    </div>

                    {detailsLoading ? (

                        <div className="flex justify-center py-16">
                            <Loader2
                                className="animate-spin text-blue-600"
                                size={30}
                            />
                        </div>

                    ) : (

                        <>
                            {/* OVERVIEW */}

                            {activeTab === "overview" && (

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                                    <SummaryCard
                                        title="Resources"
                                        value={resources.length}
                                        icon={BookOpen}
                                    />

                                    <SummaryCard
                                        title="Total Milestones"
                                        value={milestones.length}
                                        icon={Flag}
                                    />

                                    <SummaryCard
                                        title="Completed Milestones"
                                        value={completedMilestones}
                                        icon={CheckCircle2}
                                    />

                                </div>

                            )}

                            {/* RESOURCES */}

                            {activeTab === "resources" && (

                                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

                                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                Workspace Resources
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Share useful files and links with the student.
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setShowResourceForm(true)}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                                        >
                                            <Plus size={17} />
                                            Add Resource
                                        </button>

                                    </div>

                                    {resources.length === 0 ? (
                                        <EmptyState
                                            icon={BookOpen}
                                            title="No resources yet"
                                            description="Add documentation, PPTs, source code or useful links."
                                        />
                                    ) : (

                                        <div className="space-y-3">

                                            {resources.map(resource => (

                                                <div
                                                    key={resource.id}
                                                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
                                                >

                                                    <div className="flex min-w-0 items-start gap-3">
                                                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                                            <FileText size={20} />
                                                        </div>

                                                        <div className="min-w-0">
                                                            <h4 className="font-semibold text-slate-900">
                                                                {resource.title}
                                                            </h4>

                                                            <p className="mt-1 text-sm text-slate-500">
                                                                {resource.description || "No description"}
                                                            </p>

                                                            <p className="mt-1 text-xs text-slate-400">
                                                                {resource.resourceType} · {formatDate(resource.createdAt)}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <a
                                                        href={resource.resourceUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200"
                                                    >
                                                        Open
                                                        <ExternalLink size={15} />
                                                    </a>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                </div>

                            )}

                            {/* MILESTONES */}

                            {activeTab === "milestones" && (

                                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

                                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900">
                                                Project Milestones
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Track project progress and deadlines.
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setShowMilestoneForm(true)}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                                        >
                                            <Plus size={17} />
                                            Add Milestone
                                        </button>

                                    </div>

                                    {milestones.length === 0 ? (
                                        <EmptyState
                                            icon={Flag}
                                            title="No milestones created"
                                            description="Create milestones to organize the project workflow."
                                        />
                                    ) : (

                                        <div className="space-y-3">

                                            {milestones.map(milestone => (

                                                <div
                                                    key={milestone.id}
                                                    className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                                                >

                                                    <div className="flex items-start gap-3">

                                                        <div className={`mt-1 rounded-full p-2 ${
                                                            milestone.completed
                                                                ? "bg-green-50 text-green-600"
                                                                : "bg-amber-50 text-amber-600"
                                                        }`}>
                                                            {milestone.completed
                                                                ? <CheckCircle2 size={19} />
                                                                : <Clock size={19} />
                                                            }
                                                        </div>

                                                        <div>
                                                            <h4 className="font-semibold text-slate-900">
                                                                {milestone.title}
                                                            </h4>

                                                            <p className="mt-1 text-sm text-slate-500">
                                                                {milestone.description || "No description"}
                                                            </p>

                                                            <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
                                                                <CalendarDays size={14} />
                                                                Due: {formatDate(milestone.dueDate)}
                                                            </p>
                                                        </div>

                                                    </div>

                                                    <button
                                                        onClick={() => toggleMilestone(milestone)}
                                                        className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                                                            milestone.completed
                                                                ? "bg-amber-50 text-amber-700 hover:bg-amber-100"
                                                                : "bg-green-50 text-green-700 hover:bg-green-100"
                                                        }`}
                                                    >
                                                        {milestone.completed
                                                            ? "Mark Pending"
                                                            : "Mark Completed"
                                                        }
                                                    </button>

                                                </div>

                                            ))}

                                        </div>

                                    )}

                                </div>

                            )}

                            {/* MESSAGES */}

                            {activeTab === "messages" && (

                                <div className="flex h-[600px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white">

                                    <div className="border-b border-slate-200 p-5">
                                        <h3 className="font-bold text-slate-900">
                                            Workspace Messages
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Communicate directly with the student.
                                        </p>
                                    </div>

                                    <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">

                                        {messages.length === 0 ? (

                                            <EmptyState
                                                icon={MessageCircle}
                                                title="No messages yet"
                                                description="Messages sent by the student will appear here."
                                            />

                                        ) : (

                                            messages.map(message => {

                                                const isAdmin =
                                                    message.senderRole === "ADMIN";

                                                return (
                                                    <div
                                                        key={message.id}
                                                        className={`flex ${isAdmin ? "justify-end" : "justify-start"}`}
                                                    >

                                                        <div className={`max-w-[85%] rounded-2xl p-4 sm:max-w-[70%] ${
                                                            isAdmin
                                                                ? "rounded-br-sm bg-blue-600 text-white"
                                                                : "rounded-bl-sm border border-slate-200 bg-white text-slate-800"
                                                        }`}>

                                                            <p className={`mb-2 text-xs font-semibold ${
                                                                isAdmin
                                                                    ? "text-blue-100"
                                                                    : "text-blue-600"
                                                            }`}>
                                                                {message.senderName} · {message.senderRole}
                                                            </p>

                                                            <p className="whitespace-pre-wrap break-words text-sm leading-6">
                                                                {message.message}
                                                            </p>

                                                            <p className={`mt-2 text-right text-[10px] ${
                                                                isAdmin
                                                                    ? "text-blue-100"
                                                                    : "text-slate-400"
                                                            }`}>
                                                                {formatDate(message.createdAt)}
                                                            </p>

                                                        </div>

                                                    </div>
                                                );
                                            })

                                        )}

                                    </div>

                                    <form
                                        onSubmit={handleSendMessage}
                                        className="flex gap-2 border-t border-slate-200 bg-white p-3 sm:p-4"
                                    >

                                        <input
                                            type="text"
                                            value={messageInput}
                                            onChange={e => setMessageInput(e.target.value)}
                                            placeholder="Write a message..."
                                            maxLength={2000}
                                            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                        />

                                        <button
                                            type="submit"
                                            disabled={!messageInput.trim() || submitting}
                                            className="flex items-center justify-center rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            <Send size={19} />
                                        </button>

                                    </form>

                                </div>

                            )}

                        </>
                    )}

                </div>

            )}

            {/* RESOURCE MODAL */}

            {showResourceForm && (

                <Modal
                    title="Add Workspace Resource"
                    onClose={() => setShowResourceForm(false)}
                >

                    <form onSubmit={handleAddResource} className="space-y-4">

                        <FormField label="Resource Title">
                            <input
                                required
                                maxLength={150}
                                value={resourceForm.title}
                                onChange={e => setResourceForm({
                                    ...resourceForm,
                                    title: e.target.value
                                })}
                                placeholder="Project documentation"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Description">
                            <textarea
                                maxLength={500}
                                value={resourceForm.description}
                                onChange={e => setResourceForm({
                                    ...resourceForm,
                                    description: e.target.value
                                })}
                                placeholder="Describe this resource..."
                                rows={3}
                                className="form-input resize-none"
                            />
                        </FormField>

                        <FormField label="Resource URL">
                            <input
                                required
                                type="url"
                                maxLength={1000}
                                value={resourceForm.resourceUrl}
                                onChange={e => setResourceForm({
                                    ...resourceForm,
                                    resourceUrl: e.target.value
                                })}
                                placeholder="https://..."
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Resource Type">
                            <select
                                value={resourceForm.resourceType}
                                onChange={e => setResourceForm({
                                    ...resourceForm,
                                    resourceType: e.target.value
                                })}
                                className="form-input"
                            >
                                <option value="DOCUMENT">Document</option>
                                <option value="PPT">Presentation</option>
                                <option value="SOURCE_CODE">Source Code</option>
                                <option value="VIDEO">Video</option>
                                <option value="LINK">External Link</option>
                                <option value="OTHER">Other</option>
                            </select>
                        </FormField>

                        <ModalActions
                            onCancel={() => setShowResourceForm(false)}
                            submitting={submitting}
                        />

                    </form>

                </Modal>

            )}

            {/* MILESTONE MODAL */}

            {showMilestoneForm && (

                <Modal
                    title="Create Milestone"
                    onClose={() => setShowMilestoneForm(false)}
                >

                    <form onSubmit={handleAddMilestone} className="space-y-4">

                        <FormField label="Milestone Title">
                            <input
                                required
                                value={milestoneForm.title}
                                onChange={e => setMilestoneForm({
                                    ...milestoneForm,
                                    title: e.target.value
                                })}
                                placeholder="Backend development"
                                className="form-input"
                            />
                        </FormField>

                        <FormField label="Description">
                            <textarea
                                value={milestoneForm.description}
                                onChange={e => setMilestoneForm({
                                    ...milestoneForm,
                                    description: e.target.value
                                })}
                                placeholder="Describe the milestone..."
                                rows={3}
                                className="form-input resize-none"
                            />
                        </FormField>

                        <FormField label="Due Date">
                            <input
                                type="date"
                                value={milestoneForm.dueDate}
                                onChange={e => setMilestoneForm({
                                    ...milestoneForm,
                                    dueDate: e.target.value
                                })}
                                className="form-input"
                            />
                        </FormField>

                        <ModalActions
                            onCancel={() => setShowMilestoneForm(false)}
                            submitting={submitting}
                        />

                    </form>

                </Modal>

            )}

            <style>{`
                .form-input {
                    width: 100%;
                    border: 1px solid #e2e8f0;
                    border-radius: 10px;
                    padding: 12px 14px;
                    font-size: 14px;
                    outline: none;
                    background: white;
                }

                .form-input:focus {
                    border-color: #3b82f6;
                    box-shadow: 0 0 0 3px rgba(59,130,246,.1);
                }
            `}</style>

        </div>
    );
};

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

const StatCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between">
            <div className="min-w-0">
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                    {title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                    {value}
                </h3>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={21} />
            </div>
        </div>
    </div>
);

const SummaryCard = ({ title, value, icon: Icon }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm text-slate-500">{title}</p>
                <h3 className="mt-2 text-3xl font-bold text-slate-900">
                    {value}
                </h3>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={23} />
            </div>
        </div>
    </div>
);

const EmptyState = ({ icon: Icon, title, description }) => (
    <div className="py-12 text-center">
        <Icon size={38} className="mx-auto text-slate-300" />

        <h4 className="mt-4 font-semibold text-slate-800">
            {title}
        </h4>

        <p className="mt-2 text-sm text-slate-500">
            {description}
        </p>
    </div>
);

const FormField = ({ label, children }) => (
    <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
            {label}
        </label>

        {children}
    </div>
);

const Modal = ({ title, children, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4">

        <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-6">

            <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">
                    {title}
                </h3>

                <button
                    onClick={onClose}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                    <X size={19} />
                </button>
            </div>

            {children}

        </div>
    </div>
);

const ModalActions = ({ onCancel, submitting }) => (
    <div className="flex gap-3 pt-3">
        <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
            Cancel
        </button>

        <button
            type="submit"
            disabled={submitting}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            Save
        </button>
    </div>
);

export default AdminWorkspaces;