import { useEffect, useState } from "react";

import {
    FolderKanban,
    Clock,
    CheckCircle2,
    XCircle,
    IndianRupee,
    CalendarDays,
    Eye,
    RefreshCw,
    X,
    Code2,
    ExternalLink,
    FileText,
    AlertCircle,
    ArrowRight,
    Hourglass
} from "lucide-react";

import api from "../services/api";


const statusConfig = {
    SUBMITTED: {
        label: "Submitted",
        color: "bg-blue-50 text-blue-700 border-blue-100",
        icon: FileText
    },
    UNDER_REVIEW: {
        label: "Under Review",
        color: "bg-amber-50 text-amber-700 border-amber-100",
        icon: Clock
    },
    QUOTED: {
        label: "Quotation Received",
        color: "bg-purple-50 text-purple-700 border-purple-100",
        icon: IndianRupee
    },
    ACCEPTED: {
        label: "Accepted",
        color: "bg-green-50 text-green-700 border-green-100",
        icon: CheckCircle2
    },
    REJECTED: {
        label: "Rejected",
        color: "bg-red-50 text-red-700 border-red-100",
        icon: XCircle
    },
    CONVERTED_TO_PROJECT: {
        label: "Project Created",
        color: "bg-emerald-50 text-emerald-700 border-emerald-100",
        icon: CheckCircle2
    }
};


const MyCustomRequests = () => {

    const [requests, setRequests] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [selectedRequest, setSelectedRequest] = useState(null);

    const [accepting, setAccepting] = useState(false);

    const [success, setSuccess] = useState("");


    // Fetch student requests

    const fetchRequests = async () => {

        try {

            setLoading(true);
            setError("");

            const response = await api.get(
                "/custom-requests/my-requests"
            );

            setRequests(response.data || []);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to load your custom project requests."
            );

        } finally {

            setLoading(false);

        }
    };


    useEffect(() => {

        fetchRequests();

    }, []);


    // Accept quotation

    const handleAccept = async (id) => {

        if (!window.confirm(
            "Are you sure you want to accept this quotation?"
        )) {
            return;
        }

        try {

            setAccepting(true);
            setError("");

            await api.patch(
                `/custom-requests/${id}/accept`
            );

            setSuccess("Quotation accepted successfully!");

            setSelectedRequest(null);

            await fetchRequests();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to accept quotation."
            );

        } finally {

            setAccepting(false);

        }
    };


    // Statistics

    const stats = [
        {
            title: "Total Requests",
            value: requests.length,
            icon: FolderKanban,
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            title: "Under Review",
            value: requests.filter(
                r => r.status === "UNDER_REVIEW"
            ).length,
            icon: Clock,
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            title: "Quotations",
            value: requests.filter(
                r => r.status === "QUOTED"
            ).length,
            icon: IndianRupee,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Accepted",
            value: requests.filter(
                r => r.status === "ACCEPTED"
            ).length,
            icon: CheckCircle2,
            color: "text-green-600",
            bg: "bg-green-50"
        }
    ];


    const formatDate = (date) => {

        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };


    const formatPrice = (price) => {

        if (price == null) return "Not available";

        return Number(price).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        });
    };


    return (

        <div className="min-h-screen bg-[#faf8fc] px-4 py-6 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">


                {/* HEADER */}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <span className="text-sm font-semibold text-purple-600">
                            Student Workspace
                        </span>

                        <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                            My Custom Requests
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Track your project requests and review quotations from our team.
                        </p>

                    </div>


                    <button
                        onClick={fetchRequests}
                        disabled={loading}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >

                        <RefreshCw
                            size={17}
                            className={loading ? "animate-spin" : ""}
                        />

                        Refresh

                    </button>

                </div>


                {/* SUCCESS */}

                {success && (

                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">

                        <CheckCircle2 size={19} />

                        {success}

                        <button
                            onClick={() => setSuccess("")}
                            className="ml-auto"
                        >
                            <X size={17} />
                        </button>

                    </div>

                )}


                {/* ERROR */}

                {error && (

                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">

                        <AlertCircle size={19} />

                        {error}

                        <button
                            onClick={() => setError("")}
                            className="ml-auto"
                        >
                            <X size={17} />
                        </button>

                    </div>

                )}


                {/* STATISTICS */}

                <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">

                    {stats.map((stat, index) => {

                        const Icon = stat.icon;

                        return (

                            <div
                                key={index}
                                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                            >

                                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>

                                    <Icon
                                        size={21}
                                        className={stat.color}
                                    />

                                </div>

                                <h2 className="mt-4 text-2xl font-extrabold text-gray-900">
                                    {stat.value}
                                </h2>

                                <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                                    {stat.title}
                                </p>

                            </div>

                        );

                    })}

                </div>


                {/* REQUEST LIST */}

                <div className="mt-9">

                    <div className="mb-5">

                        <h2 className="text-lg font-bold text-gray-900">
                            Your Requests
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            All your custom project submissions.
                        </p>

                    </div>


                    {loading ? (

                        <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">

                            <RefreshCw
                                size={30}
                                className="mx-auto animate-spin text-purple-600"
                            />

                            <p className="mt-4 text-sm text-gray-500">
                                Loading your requests...
                            </p>

                        </div>

                    ) : requests.length === 0 ? (

                        <div className="rounded-2xl border border-dashed border-purple-200 bg-white px-5 py-16 text-center">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50">

                                <FolderKanban
                                    size={30}
                                    className="text-purple-600"
                                />

                            </div>

                            <h3 className="mt-5 text-lg font-bold text-gray-900">
                                No custom requests yet
                            </h3>

                            <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500">
                                Your submitted project requests will appear here.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-4">

                            {requests.map((request) => {

                                const status =
                                    statusConfig[request.status] ||
                                    statusConfig.SUBMITTED;

                                const StatusIcon = status.icon;

                                return (

                                    <div
                                        key={request.id}
                                        className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
                                    >

                                        <div className="p-4 sm:p-6">

                                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                                                <div className="min-w-0 flex-1">

                                                    <div className="flex flex-wrap items-center gap-2">

                                                        <span className="text-xs font-bold text-purple-600">
                                                            REQUEST #{request.id}
                                                        </span>

                                                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${status.color}`}>

                                                            <StatusIcon size={13} />

                                                            {status.label}

                                                        </span>

                                                    </div>


                                                    <h3 className="mt-3 text-lg font-bold text-gray-900">
                                                        {request.projectTitle}
                                                    </h3>


                                                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                                        {request.projectDescription}
                                                    </p>


                                                    <div className="mt-4 flex flex-wrap gap-2">

                                                        {(request.requiredTechnologies || []).map((tech, index) => (

                                                            <span
                                                                key={index}
                                                                className="rounded-lg bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700"
                                                            >
                                                                {tech}
                                                            </span>

                                                        ))}

                                                    </div>


                                                    <p className="mt-4 flex items-center gap-2 text-xs text-gray-400">

                                                        <CalendarDays size={15} />

                                                        Submitted on {formatDate(request.createdAt)}

                                                    </p>

                                                </div>


                                                {/* QUOTATION */}

                                                <div className="w-full rounded-xl border border-gray-100 bg-gray-50 p-4 sm:w-56 sm:shrink-0">

                                                    <p className="text-xs font-medium text-gray-500">
                                                        Admin Quotation
                                                    </p>

                                                    {request.quotedPrice != null ? (

                                                        <>

                                                            <h3 className="mt-2 text-2xl font-extrabold text-purple-700">
                                                                {formatPrice(request.quotedPrice)}
                                                            </h3>

                                                            <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">

                                                                <Clock size={14} />

                                                                {request.expectedDeliveryDays} days delivery

                                                            </p>

                                                        </>

                                                    ) : (

                                                        <div className="mt-3">

                                                            <p className="text-sm font-semibold text-gray-700">
                                                                Awaiting quotation
                                                            </p>

                                                            <p className="mt-1 text-xs text-gray-400">
                                                                Our team is reviewing your requirements.
                                                            </p>

                                                        </div>

                                                    )}

                                                </div>

                                            </div>


                                            {/* ADMIN REMARKS */}

                                            {request.adminRemarks && (

                                                <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">

                                                    <p className="text-xs font-bold text-amber-800">
                                                        Admin Remarks
                                                    </p>

                                                    <p className="mt-2 text-sm leading-6 text-amber-900">
                                                        {request.adminRemarks}
                                                    </p>

                                                </div>

                                            )}


                                            {/* ACTIONS */}

                                            <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">

                                                <button
                                                    onClick={() => setSelectedRequest(request)}
                                                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                                >

                                                    <Eye size={17} />

                                                    View Details

                                                </button>


                                                {request.status === "QUOTED" && (

                                                    <button
                                                        onClick={() => handleAccept(request.id)}
                                                        disabled={accepting}
                                                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-purple-800 disabled:opacity-50"
                                                    >

                                                        {accepting ? (
                                                            <RefreshCw size={17} className="animate-spin" />
                                                        ) : (
                                                            <CheckCircle2 size={17} />
                                                        )}

                                                        Accept Quotation

                                                        <ArrowRight size={16} />

                                                    </button>

                                                )}

                                            </div>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    )}

                </div>

            </div>


            {/* DETAILS MODAL */}

            {selectedRequest && (

                <div
                    className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
                    onClick={() => setSelectedRequest(null)}
                >

                    <div
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-7"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-xs font-bold text-purple-600">
                                    REQUEST #{selectedRequest.id}
                                </p>

                                <h2 className="mt-2 text-xl font-extrabold text-gray-900">
                                    Project Details
                                </h2>

                            </div>

                            <button
                                onClick={() => setSelectedRequest(null)}
                                className="rounded-xl bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                            >
                                <X size={20} />
                            </button>

                        </div>


                        <div className="mt-6 space-y-5">

                            <div>

                                <p className="text-xs font-semibold text-gray-400">
                                    PROJECT TITLE
                                </p>

                                <h3 className="mt-2 text-base font-bold text-gray-900">
                                    {selectedRequest.projectTitle}
                                </h3>

                            </div>


                            <div>

                                <p className="text-xs font-semibold text-gray-400">
                                    DESCRIPTION
                                </p>

                                <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-600">
                                    {selectedRequest.projectDescription}
                                </p>

                            </div>


                            <div>

                                <p className="text-xs font-semibold text-gray-400">
                                    REQUIRED TECHNOLOGIES
                                </p>

                                <div className="mt-2 flex flex-wrap gap-2">

                                    {(selectedRequest.requiredTechnologies || []).map((tech, index) => (

                                        <span
                                            key={index}
                                            className="rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700"
                                        >
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                            </div>


                            {selectedRequest.referenceUrl && (

                                <div>

                                    <p className="text-xs font-semibold text-gray-400">
                                        REFERENCE URL
                                    </p>

                                    <a
                                        href={selectedRequest.referenceUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-2 inline-flex items-center gap-2 break-all text-sm font-medium text-purple-700 hover:underline"
                                    >

                                        {selectedRequest.referenceUrl}

                                        <ExternalLink size={15} />

                                    </a>

                                </div>

                            )}


                            <div className="grid grid-cols-2 gap-4">

                                <div className="rounded-xl bg-gray-50 p-4">

                                    <p className="text-xs text-gray-500">
                                        Your Proposed Budget
                                    </p>

                                    <p className="mt-2 text-lg font-bold text-gray-900">
                                        {formatPrice(selectedRequest.proposedBudget)}
                                    </p>

                                </div>


                                <div className="rounded-xl bg-purple-50 p-4">

                                    <p className="text-xs text-purple-600">
                                        Admin Quotation
                                    </p>

                                    <p className="mt-2 text-lg font-bold text-purple-800">
                                        {formatPrice(selectedRequest.quotedPrice)}
                                    </p>

                                </div>

                            </div>


                            {selectedRequest.expectedDeliveryDays != null && (

                                <div className="rounded-xl border border-gray-100 p-4">

                                    <p className="text-xs font-semibold text-gray-500">
                                        EXPECTED DELIVERY
                                    </p>

                                    <p className="mt-2 flex items-center gap-2 text-sm font-bold text-gray-900">

                                        <CalendarDays size={17} className="text-purple-600" />

                                        {selectedRequest.expectedDeliveryDays} Days

                                    </p>

                                </div>

                            )}


                            {selectedRequest.adminRemarks && (

                                <div className="rounded-xl border border-amber-100 bg-amber-50 p-4">

                                    <p className="text-sm font-bold text-amber-800">
                                        Admin Remarks
                                    </p>

                                    <p className="mt-2 text-sm leading-6 text-amber-900">
                                        {selectedRequest.adminRemarks}
                                    </p>

                                </div>

                            )}

                        </div>


                        {selectedRequest.status === "QUOTED" && (

                            <button
                                onClick={() => handleAccept(selectedRequest.id)}
                                disabled={accepting}
                                className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white hover:bg-purple-800 disabled:opacity-50"
                            >

                                <CheckCircle2 size={18} />

                                {accepting ? "Accepting..." : "Accept Quotation"}

                            </button>

                        )}

                    </div>

                </div>

            )}

        </div>

    );

};

export default MyCustomRequests;