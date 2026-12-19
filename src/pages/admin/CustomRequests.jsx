import { useEffect, useMemo, useState } from "react";
import {
    Search,
    RefreshCw,
    Eye,
    Clock,
    CheckCircle2,
    XCircle,
    FileText,
    IndianRupee,
    CalendarDays,
    User,
    Code2,
    ExternalLink,
    X,
    Loader2,
    MessageSquare,
    Send
} from "lucide-react";

import api from "../../services/api";

const statusStyles = {
    SUBMITTED: "bg-blue-50 text-blue-700 border-blue-200",
    UNDER_REVIEW: "bg-amber-50 text-amber-700 border-amber-200",
    QUOTED: "bg-purple-50 text-purple-700 border-purple-200",
    ACCEPTED: "bg-emerald-50 text-emerald-700 border-emerald-200",
    REJECTED: "bg-red-50 text-red-700 border-red-200",
    CONVERTED_TO_PROJECT: "bg-teal-50 text-teal-700 border-teal-200"
};

const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value || 0);

const formatDate = (value) => {
    if (!value) return "—";

    return new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
};

function StatusBadge({ status }) {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                statusStyles[status] || "bg-gray-100 text-gray-600 border-gray-200"
            }`}
        >
            {(status || "UNKNOWN").replaceAll("_", " ")}
        </span>
    );
}

function CustomRequests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [selectedRequest, setSelectedRequest] = useState(null);

    const [quoteModal, setQuoteModal] = useState(false);
    const [quotePrice, setQuotePrice] = useState("");
    const [deliveryDays, setDeliveryDays] = useState("");
    const [quoteRemarks, setQuoteRemarks] = useState("");

    const [rejectModal, setRejectModal] = useState(false);
    const [rejectRemarks, setRejectRemarks] = useState("");

    const [submitting, setSubmitting] = useState(false);

    const fetchRequests = async (showRefresh = false) => {
        try {
            if (showRefresh) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await api.get("/custom-requests/admin/all");

            setRequests(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            console.error("Failed to fetch custom requests:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load custom project requests."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const filteredRequests = useMemo(() => {
        return requests.filter((request) => {
            const query = search.trim().toLowerCase();

            const matchesSearch =
                !query ||
                String(request.id).includes(query) ||
                (request.studentName || "").toLowerCase().includes(query) ||
                (request.projectTitle || "").toLowerCase().includes(query) ||
                (request.status || "").toLowerCase().includes(query) ||
                (request.requiredTechnologies || []).some((tech) =>
                    tech.toLowerCase().includes(query)
                );

            const matchesStatus =
                statusFilter === "ALL" ||
                request.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [requests, search, statusFilter]);

    const stats = useMemo(() => ({
        total: requests.length,
        submitted: requests.filter((r) => r.status === "SUBMITTED").length,
        reviewing: requests.filter((r) => r.status === "UNDER_REVIEW").length,
        quoted: requests.filter((r) => r.status === "QUOTED").length,
        completed: requests.filter((r) =>
            ["ACCEPTED", "CONVERTED_TO_PROJECT"].includes(r.status)
        ).length
    }), [requests]);

    const updateRequest = (updatedRequest) => {
        setRequests((previous) =>
            previous.map((request) =>
                request.id === updatedRequest.id
                    ? updatedRequest
                    : request
            )
        );

        setSelectedRequest(updatedRequest);
    };

    const handleReview = async (request) => {
        try {
            setSubmitting(true);

            const response = await api.patch(
                `/custom-requests/admin/${request.id}/review`
            );

            updateRequest(response.data);
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update request status."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const openQuoteModal = (request) => {
        setSelectedRequest(request);
        setQuotePrice(request.quotedPrice || "");
        setDeliveryDays(request.expectedDeliveryDays || "");
        setQuoteRemarks(request.adminRemarks || "");
        setQuoteModal(true);
    };

    const handleQuote = async (e) => {
        e.preventDefault();

        if (!quotePrice || Number(quotePrice) <= 0) {
            alert("Enter a valid quotation price.");
            return;
        }

        if (!deliveryDays || Number(deliveryDays) <= 0) {
            alert("Enter valid delivery days.");
            return;
        }

        try {
            setSubmitting(true);

            const response = await api.patch(
                `/custom-requests/admin/${selectedRequest.id}/quote`,
                {
                    quotedPrice: Number(quotePrice),
                    expectedDeliveryDays: Number(deliveryDays),
                    adminRemarks: quoteRemarks.trim() || null
                }
            );

            updateRequest(response.data);
            setQuoteModal(false);
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to submit quotation."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const openRejectModal = (request) => {
        setSelectedRequest(request);
        setRejectRemarks("");
        setRejectModal(true);
    };

    const handleReject = async (e) => {
        e.preventDefault();

        try {
            setSubmitting(true);

            const response = await api.patch(
                `/custom-requests/admin/${selectedRequest.id}/reject`,
                {
                    remarks: rejectRemarks.trim() || null
                }
            );

            updateRequest(response.data);
            setRejectModal(false);
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to reject this request."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const closeDetails = () => {
        setSelectedRequest(null);
    };

    const canReview = (status) => status === "SUBMITTED";

    const canQuote = (status) =>
        ["SUBMITTED", "UNDER_REVIEW"].includes(status);

    const canReject = (status) =>
        ["SUBMITTED", "UNDER_REVIEW", "QUOTED"].includes(status);

    return (
        <div className="min-h-screen space-y-6 bg-gray-50 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Custom Project Requests
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Review student requirements, manage quotations and track requests.
                    </p>
                </div>

                <button
                    onClick={() => fetchRequests(true)}
                    disabled={refreshing}
                    className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100 disabled:opacity-60 sm:self-auto"
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                <StatCard
                    title="Total Requests"
                    value={stats.total}
                    icon={FileText}
                    iconStyle="bg-blue-50 text-blue-600"
                />

                <StatCard
                    title="Submitted"
                    value={stats.submitted}
                    icon={Clock}
                    iconStyle="bg-indigo-50 text-indigo-600"
                />

                <StatCard
                    title="Under Review"
                    value={stats.reviewing}
                    icon={Eye}
                    iconStyle="bg-amber-50 text-amber-600"
                />

                <StatCard
                    title="Quoted"
                    value={stats.quoted}
                    icon={IndianRupee}
                    iconStyle="bg-purple-50 text-purple-600"
                />

                <StatCard
                    title="Accepted / Converted"
                    value={stats.completed}
                    icon={CheckCircle2}
                    iconStyle="bg-emerald-50 text-emerald-600"
                />
            </div>

            {/* Search and Filters */}
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-3 lg:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by student, project, technology or ID..."
                            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 lg:w-52"
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="SUBMITTED">Submitted</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="QUOTED">Quoted</option>
                        <option value="ACCEPTED">Accepted</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="CONVERTED_TO_PROJECT">
                            Converted to Project
                        </option>
                    </select>
                </div>

                <div className="mt-3 text-xs text-gray-500">
                    Showing {filteredRequests.length} of {requests.length} requests
                </div>
            </div>

            {/* Error */}
            {error && (
                <div className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between">
                    <span>{error}</span>

                    <button
                        onClick={() => fetchRequests()}
                        className="font-semibold underline"
                    >
                        Try again
                    </button>
                </div>
            )}

            {/* Loading */}
            {loading ? (
                <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-200 bg-white">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                        <Loader2 className="animate-spin" size={20} />
                        Loading custom requests...
                    </div>
                </div>
            ) : filteredRequests.length === 0 ? (
                <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 text-center">
                    <div className="mb-3 rounded-full bg-gray-100 p-4">
                        <FileText size={28} className="text-gray-400" />
                    </div>

                    <h3 className="font-semibold text-gray-800">
                        No requests found
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                        No custom project requests match your search.
                    </p>
                </div>
            ) : (
                <>
                    {/* Desktop Table */}
                    <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:block">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] text-left">
                                <thead className="border-b border-gray-100 bg-gray-50">
                                    <tr>
                                        {[
                                            "Request",
                                            "Student",
                                            "Project",
                                            "Technologies",
                                            "Budget",
                                            "Status",
                                            "Date",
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
                                    {filteredRequests.map((request) => (
                                        <tr
                                            key={request.id}
                                            className="transition hover:bg-gray-50"
                                        >
                                            <td className="px-5 py-4">
                                                <span className="font-semibold text-gray-800">
                                                    #{request.id}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="font-medium text-gray-800">
                                                    {request.studentName || "Student"}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-400">
                                                    User ID: {request.userId}
                                                </p>
                                            </td>

                                            <td className="max-w-52 px-5 py-4">
                                                <p className="truncate text-sm font-medium text-gray-800">
                                                    {request.projectTitle}
                                                </p>
                                            </td>

                                            <td className="max-w-52 px-5 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {(request.requiredTechnologies || [])
                                                        .slice(0, 2)
                                                        .map((tech) => (
                                                            <span
                                                                key={tech}
                                                                className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600"
                                                            >
                                                                {tech}
                                                            </span>
                                                        ))}

                                                    {(request.requiredTechnologies || []).length > 2 && (
                                                        <span className="text-xs text-gray-500">
                                                            +{request.requiredTechnologies.length - 2}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                                                {formatCurrency(request.proposedBudget)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <StatusBadge status={request.status} />
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-500">
                                                {formatDate(request.createdAt)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setSelectedRequest(request)}
                                                        title="View details"
                                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    {canReview(request.status) && (
                                                        <button
                                                            onClick={() => handleReview(request)}
                                                            disabled={submitting}
                                                            title="Mark under review"
                                                            className="rounded-lg bg-amber-50 p-2 text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                                                        >
                                                            <Clock size={16} />
                                                        </button>
                                                    )}

                                                    {canQuote(request.status) && (
                                                        <button
                                                            onClick={() => openQuoteModal(request)}
                                                            title="Provide quotation"
                                                            className="rounded-lg bg-indigo-50 p-2 text-indigo-700 hover:bg-indigo-100"
                                                        >
                                                            <IndianRupee size={16} />
                                                        </button>
                                                    )}

                                                    {canReject(request.status) && (
                                                        <button
                                                            onClick={() => openRejectModal(request)}
                                                            title="Reject request"
                                                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mobile / Tablet Cards */}
                    <div className="grid gap-4 lg:hidden">
                        {filteredRequests.map((request) => (
                            <div
                                key={request.id}
                                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-gray-400">
                                            REQUEST #{request.id}
                                        </p>

                                        <h3 className="mt-1 break-words font-semibold text-gray-900">
                                            {request.projectTitle}
                                        </h3>

                                        <p className="mt-1 text-sm text-gray-500">
                                            {request.studentName || "Student"}
                                        </p>
                                    </div>

                                    <StatusBadge status={request.status} />
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Proposed Budget
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {formatCurrency(request.proposedBudget)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Submitted
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-gray-800">
                                            {formatDate(request.createdAt)}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {(request.requiredTechnologies || []).map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-700"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-3">
                                    <button
                                        onClick={() => setSelectedRequest(request)}
                                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-700"
                                    >
                                        <Eye size={15} />
                                        Details
                                    </button>

                                    {canReview(request.status) && (
                                        <button
                                            onClick={() => handleReview(request)}
                                            disabled={submitting}
                                            className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-700"
                                        >
                                            Review
                                        </button>
                                    )}

                                    {canQuote(request.status) && (
                                        <button
                                            onClick={() => openQuoteModal(request)}
                                            className="rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white"
                                        >
                                            Quote
                                        </button>
                                    )}

                                    {canReject(request.status) && (
                                        <button
                                            onClick={() => openRejectModal(request)}
                                            className="rounded-lg bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-600"
                                        >
                                            Reject
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Request Details Modal */}
            {selectedRequest && !quoteModal && !rejectModal && (
                <Modal onClose={closeDetails} title={`Request #${selectedRequest.id}`}>
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h3 className="text-lg font-bold text-gray-900">
                                {selectedRequest.projectTitle}
                            </h3>
                            <StatusBadge status={selectedRequest.status} />
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <DetailItem
                                icon={User}
                                label="Student"
                                value={selectedRequest.studentName || "Student"}
                            />

                            <DetailItem
                                icon={FileText}
                                label="User ID"
                                value={selectedRequest.userId}
                            />

                            <DetailItem
                                icon={IndianRupee}
                                label="Proposed Budget"
                                value={formatCurrency(selectedRequest.proposedBudget)}
                            />

                            <DetailItem
                                icon={CalendarDays}
                                label="Submitted"
                                value={formatDate(selectedRequest.createdAt)}
                            />

                            <DetailItem
                                icon={IndianRupee}
                                label="Quoted Price"
                                value={
                                    selectedRequest.quotedPrice
                                        ? formatCurrency(selectedRequest.quotedPrice)
                                        : "Not quoted"
                                }
                            />

                            <DetailItem
                                icon={Clock}
                                label="Expected Delivery"
                                value={
                                    selectedRequest.expectedDeliveryDays
                                        ? `${selectedRequest.expectedDeliveryDays} days`
                                        : "Not specified"
                                }
                            />
                        </div>

                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                <FileText size={16} />
                                Project Description
                            </h4>

                            <p className="whitespace-pre-wrap rounded-xl bg-gray-50 p-4 text-sm leading-6 text-gray-600">
                                {selectedRequest.projectDescription || "No description provided."}
                            </p>
                        </div>

                        <div>
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                <Code2 size={16} />
                                Required Technologies
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {(selectedRequest.requiredTechnologies || []).length > 0
                                    ? selectedRequest.requiredTechnologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-medium text-indigo-700"
                                        >
                                            {tech}
                                        </span>
                                    ))
                                    : <span className="text-sm text-gray-400">Not specified</span>
                                }
                            </div>
                        </div>

                        {selectedRequest.referenceUrl && (
                            <a
                                href={selectedRequest.referenceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:underline"
                            >
                                <ExternalLink size={15} />
                                Open Reference URL
                            </a>
                        )}

                        {selectedRequest.adminRemarks && (
                            <div>
                                <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                                    <MessageSquare size={16} />
                                    Admin Remarks
                                </h4>

                                <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                                    {selectedRequest.adminRemarks}
                                </p>
                            </div>
                        )}

                        <div className="flex flex-wrap justify-end gap-2 border-t border-gray-100 pt-4">
                            {canReview(selectedRequest.status) && (
                                <button
                                    onClick={() => handleReview(selectedRequest)}
                                    disabled={submitting}
                                    className="rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-50"
                                >
                                    Mark Under Review
                                </button>
                            )}

                            {canQuote(selectedRequest.status) && (
                                <button
                                    onClick={() => openQuoteModal(selectedRequest)}
                                    className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                                >
                                    Provide Quote
                                </button>
                            )}

                            {canReject(selectedRequest.status) && (
                                <button
                                    onClick={() => openRejectModal(selectedRequest)}
                                    className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100"
                                >
                                    Reject Request
                                </button>
                            )}
                        </div>
                    </div>
                </Modal>
            )}

            {/* Quotation Modal */}
            {quoteModal && (
                <Modal
                    title="Provide Project Quotation"
                    onClose={() => setQuoteModal(false)}
                >
                    <form onSubmit={handleQuote} className="space-y-4">
                        <div>
                            <p className="mb-1 text-sm font-semibold text-gray-800">
                                {selectedRequest?.projectTitle}
                            </p>
                            <p className="text-xs text-gray-500">
                                Request #{selectedRequest?.id}
                            </p>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Quoted Price (₹)
                            </label>

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                required
                                value={quotePrice}
                                onChange={(e) => setQuotePrice(e.target.value)}
                                placeholder="Enter quotation amount"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Expected Delivery (Days)
                            </label>

                            <input
                                type="number"
                                min="1"
                                step="1"
                                required
                                value={deliveryDays}
                                onChange={(e) => setDeliveryDays(e.target.value)}
                                placeholder="Enter delivery days"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Remarks (Optional)
                            </label>

                            <textarea
                                rows="3"
                                value={quoteRemarks}
                                onChange={(e) => setQuoteRemarks(e.target.value)}
                                placeholder="Add quotation details..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />
                        </div>

                        <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setQuoteModal(false)}
                                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                            >
                                {submitting
                                    ? <Loader2 size={16} className="animate-spin" />
                                    : <Send size={16} />
                                }
                                Submit Quotation
                            </button>
                        </div>
                    </form>
                </Modal>
            )}

            {/* Reject Modal */}
            {rejectModal && (
                <Modal
                    title="Reject Custom Request"
                    onClose={() => setRejectModal(false)}
                >
                    <form onSubmit={handleReject} className="space-y-4">
                        <p className="text-sm text-gray-600">
                            Are you sure you want to reject request{" "}
                            <strong>#{selectedRequest?.id}</strong>?
                        </p>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Rejection Remarks
                            </label>

                            <textarea
                                rows="4"
                                value={rejectRemarks}
                                onChange={(e) => setRejectRemarks(e.target.value)}
                                placeholder="Explain why this request is being rejected..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                            />
                        </div>

                        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={() => setRejectModal(false)}
                                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                            >
                                {submitting
                                    ? <Loader2 size={16} className="animate-spin" />
                                    : <XCircle size={16} />
                                }
                                Confirm Rejection
                            </button>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
}

function StatCard({ title, value, icon: Icon, iconStyle }) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
                <div className={`rounded-xl p-2.5 ${iconStyle}`}>
                    <Icon size={19} />
                </div>
            </div>

            <p className="mt-4 text-2xl font-bold text-gray-900">
                {value}
            </p>

            <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                {title}
            </p>
        </div>
    );
}

function DetailItem({ icon: Icon, label, value }) {
    return (
        <div className="flex items-start gap-3 rounded-xl bg-gray-50 p-3">
            <div className="rounded-lg bg-white p-2 text-gray-500 shadow-sm">
                <Icon size={16} />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-gray-400">{label}</p>
                <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                    {value ?? "—"}
                </p>
            </div>
        </div>
    );
}

function Modal({ title, children, onClose }) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3 border-b border-gray-100 pb-4">
                    <h2 className="text-lg font-bold text-gray-900">
                        {title}
                    </h2>

                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                {children}
            </div>
        </div>
    );
}

export default CustomRequests;