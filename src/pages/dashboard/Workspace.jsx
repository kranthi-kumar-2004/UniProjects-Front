import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    FolderKanban,
    Clock,
    FileText,
    MessageCircle,
    Send,
    CheckCircle2,
    Circle,
    Loader2,
    Code2,
    ExternalLink,
    AlertCircle,
    RefreshCw,
    ArrowLeft,
    Headphones
} from "lucide-react";
import api from "../../services/api";

const formatDate = (date) => {
    if (!date) return "Not scheduled";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
};

export default function Workspace() {
    const { workspaceId } = useParams();

    const [selectedProject, setSelectedProject] = useState(null);
    const [resources, setResources] = useState([]);
    const [milestones, setMilestones] = useState([]);
    const [messages, setMessages] = useState([]);

    const [message, setMessage] = useState("");
    const [activeTab, setActiveTab] = useState("overview");

    const [loading, setLoading] = useState(true);
    const [messageLoading, setMessageLoading] = useState(false);
    const [error, setError] = useState("");

    const fetchWorkspace = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/workspaces/my-workspaces");
            const workspaces = Array.isArray(response.data)
                ? response.data
                : [];

            const project = workspaces.find(
                item => String(item.workspaceId) === String(workspaceId)
            );

            if (!project) {
                setSelectedProject(null);
                setError("Workspace not found or you do not have access.");
                return;
            }

            setSelectedProject(project);

            const [resourceResult, milestoneResult, messageResult] =
                await Promise.all([
                    api.get(`/workspaces/${workspaceId}/resources`),
                    api.get(`/workspaces/${workspaceId}/milestones`),
                    api.get(`/workspaces/${workspaceId}/messages`)
                ]);

            setResources(
                Array.isArray(resourceResult.data) ? resourceResult.data : []
            );

            setMilestones(
                Array.isArray(milestoneResult.data) ? milestoneResult.data : []
            );

            setMessages(
                Array.isArray(messageResult.data) ? messageResult.data : []
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to load workspace."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (workspaceId) {
            fetchWorkspace();
        } else {
            setError("Workspace ID is missing.");
            setLoading(false);
        }
    }, [workspaceId]);

    const handleSendMessage = async (event) => {
        event.preventDefault();

        if (!message.trim() || messageLoading) return;

        try {
            setMessageLoading(true);

            const response = await api.post(
                `/workspaces/${workspaceId}/messages`,
                { message: message.trim() }
            );

            setMessages(previous => [...previous, response.data]);
            setMessage("");
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to send your message."
            );
        } finally {
            setMessageLoading(false);
        }
    };

    const tabs = [
        { id: "overview", label: "Overview", icon: FolderKanban },
        { id: "timeline", label: "Timeline", icon: Clock },
        { id: "resources", label: "Resources", icon: FileText },
        { id: "discussion", label: "Discussion", icon: MessageCircle }
    ];

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="animate-spin mx-auto text-purple-700" size={35} />
                    <p className="text-sm text-gray-500 mt-3">
                        Loading workspace...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !selectedProject) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-5">
                <div className="max-w-md text-center">
                    <AlertCircle size={42} className="mx-auto text-red-500 mb-4" />

                    <h2 className="text-xl font-bold text-gray-900">
                        Unable to Load Workspace
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        {error}
                    </p>

                    <button
                        onClick={fetchWorkspace}
                        className="mt-5 inline-flex items-center gap-2 px-5 py-3 bg-purple-700 text-white rounded-xl"
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>

                    <div>
                        <Link
                            to="/my-projects"
                            className="inline-block mt-4 text-sm text-purple-700 font-semibold"
                        >
                            Back to My Projects
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const completedMilestones = milestones.filter(m => m.completed).length;

    return (
        <main className="min-h-screen bg-gray-50 pb-10">

            <header className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
                    <Link
                        to="/my-projects"
                        className="inline-flex items-center gap-2 text-sm text-purple-700 font-semibold mb-4"
                    >
                        <ArrowLeft size={16} />
                        My Projects
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="min-w-0">
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                                {selectedProject.projectTitle}
                            </h1>

                            <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                Project Workspace
                            </p>
                        </div>

                        <span className="self-start rounded-full bg-green-50 text-green-700 px-3 py-2 text-xs font-semibold">
                            {selectedProject.status || "ACTIVE"}
                        </span>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

                <section className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-7 mb-5">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                            <Code2 className="text-purple-700" size={24} />
                        </div>

                        <div>
                            <p className="font-bold text-gray-900">
                                Project Overview
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Your project workspace and learning resources.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6 pt-5 border-t">
                        <InfoItem
                            label="Purchase Date"
                            value={formatDate(selectedProject.createdAt)}
                        />

                        <InfoItem
                            label="Expected Delivery"
                            value={formatDate(selectedProject.expectedDeliveryDate)}
                        />

                        <InfoItem
                            label="Milestones Completed"
                            value={`${completedMilestones}/${milestones.length}`}
                        />
                    </div>
                </section>

                <section className="bg-white border rounded-2xl overflow-hidden">

                    <div className="flex overflow-x-auto border-b">
                        {tabs.map(tab => {
                            const Icon = tab.icon;

                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 px-4 sm:px-5 py-4 text-sm font-semibold whitespace-nowrap border-b-2 ${
                                        activeTab === tab.id
                                            ? "border-purple-700 text-purple-700"
                                            : "border-transparent text-gray-500"
                                    }`}
                                >
                                    <Icon size={17} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="p-4 sm:p-7">

                        {activeTab === "overview" && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div className="rounded-2xl bg-purple-50 p-5">
                                    <FolderKanban size={25} className="text-purple-700" />

                                    <h3 className="font-bold text-gray-900 mt-3">
                                        Project Progress
                                    </h3>

                                    <p className="text-sm text-gray-600 mt-2">
                                        {completedMilestones} of {milestones.length} milestones completed.
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-green-50 p-5">
                                    <Headphones size={25} className="text-green-700" />

                                    <h3 className="font-bold text-gray-900 mt-3">
                                        Need Assistance?
                                    </h3>

                                    <p className="text-sm text-gray-600 mt-2">
                                        Contact the UniProjects support team for help.
                                    </p>

                                    <Link
                                        to="/support"
                                        className="inline-flex items-center gap-2 mt-3 text-sm text-green-700 font-semibold"
                                    >
                                        Contact Support
                                        <ExternalLink size={14} />
                                    </Link>
                                </div>
                            </div>
                        )}

                        {activeTab === "timeline" && (
                            <div>
                                <h3 className="font-bold text-lg mb-5">
                                    Project Milestones
                                </h3>

                                {milestones.length === 0 ? (
                                    <EmptyState text="No milestones have been added yet." />
                                ) : (
                                    <div className="space-y-5">
                                        {milestones.map((milestone) => (
                                            <div key={milestone.id} className="flex gap-3">
                                                <div className="shrink-0">
                                                    {milestone.completed ? (
                                                        <CheckCircle2 size={23} className="text-green-600" />
                                                    ) : (
                                                        <Circle size={23} className="text-gray-300" />
                                                    )}
                                                </div>

                                                <div className="min-w-0">
                                                    <h4 className="font-semibold text-gray-900">
                                                        {milestone.title}
                                                    </h4>

                                                    {milestone.description && (
                                                        <p className="text-sm text-gray-500 mt-1">
                                                            {milestone.description}
                                                        </p>
                                                    )}

                                                    <p className="text-xs text-gray-400 mt-2">
                                                        Due: {formatDate(milestone.dueDate)}
                                                    </p>

                                                    <span className={`inline-block mt-2 text-xs font-semibold rounded-full px-3 py-1 ${
                                                        milestone.completed
                                                            ? "bg-green-50 text-green-700"
                                                            : "bg-yellow-50 text-yellow-700"
                                                    }`}>
                                                        {milestone.completed ? "Completed" : "Pending"}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "resources" && (
                            <div>
                                <h3 className="font-bold text-lg mb-5">
                                    Project Resources
                                </h3>

                                {resources.length === 0 ? (
                                    <EmptyState text="No resources have been uploaded yet." />
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {resources.map(resource => (
                                            <article
                                                key={resource.id}
                                                className="border rounded-2xl p-4"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                                                        <FileText size={20} className="text-purple-700" />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="font-semibold text-gray-900 break-words">
                                                            {resource.title}
                                                        </h4>

                                                        <p className="text-xs text-gray-400 mt-1">
                                                            {resource.resourceType || "Resource"}
                                                        </p>
                                                    </div>
                                                </div>

                                                {resource.description && (
                                                    <p className="text-sm text-gray-500 mt-3">
                                                        {resource.description}
                                                    </p>
                                                )}

                                                <p className="text-xs text-gray-400 mt-3">
                                                    Uploaded by: {resource.uploadedBy || "Team"}
                                                </p>

                                                {resource.resourceUrl && (
                                                    <a
                                                        href={resource.resourceUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-2 mt-4 text-sm text-purple-700 font-semibold"
                                                    >
                                                        Open Resource
                                                        <ExternalLink size={15} />
                                                    </a>
                                                )}
                                            </article>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === "discussion" && (
                            <div>
                                <h3 className="font-bold text-lg mb-5">
                                    Project Discussion
                                </h3>

                                <div className="space-y-3 max-h-[420px] overflow-y-auto">
                                    {messages.length === 0 ? (
                                        <EmptyState text="No messages yet. Start a conversation." />
                                    ) : (
                                        messages.map(msg => (
                                            <div
                                                key={msg.id}
                                                className="rounded-xl bg-gray-50 p-4"
                                            >
                                                <div className="flex items-center justify-between gap-3">
                                                    <p className="font-semibold text-sm text-gray-900">
                                                        {msg.senderName || "User"}
                                                    </p>

                                                    <span className="text-xs text-gray-400">
                                                        {formatDate(msg.createdAt)}
                                                    </span>
                                                </div>

                                                <p className="text-xs text-purple-700 mt-1">
                                                    {msg.senderRole || "Member"}
                                                </p>

                                                <p className="text-sm text-gray-700 mt-3 whitespace-pre-wrap break-words">
                                                    {msg.message}
                                                </p>
                                            </div>
                                        ))
                                    )}
                                </div>

                                <form
                                    onSubmit={handleSendMessage}
                                    className="flex gap-2 mt-5"
                                >
                                    <input
                                        value={message}
                                        onChange={e => setMessage(e.target.value)}
                                        placeholder="Write your message..."
                                        className="flex-1 min-w-0 border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-200"
                                    />

                                    <button
                                        type="submit"
                                        disabled={messageLoading || !message.trim()}
                                        className="w-12 shrink-0 rounded-xl bg-purple-700 text-white flex items-center justify-center disabled:opacity-50"
                                    >
                                        {messageLoading ? (
                                            <Loader2 size={19} className="animate-spin" />
                                        ) : (
                                            <Send size={19} />
                                        )}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}

function InfoItem({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-xs text-gray-400">{label}</p>
            <p className="font-semibold text-sm text-gray-800 mt-1 break-words">
                {value}
            </p>
        </div>
    );
}

function EmptyState({ text }) {
    return (
        <div className="py-10 text-center">
            <FolderKanban size={30} className="mx-auto text-purple-400" />
            <p className="text-sm text-gray-500 mt-3">{text}</p>
        </div>
    );
}