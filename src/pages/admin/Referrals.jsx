
import { useCallback, useEffect, useMemo, useState } from "react";

import {
    Users,
    ShoppingBag,
    Wallet,
    TrendingUp,
    Clock,
    CheckCircle2,
    XCircle,
    Search,
    RefreshCw,
    LoaderCircle,
    AlertCircle,
    IndianRupee,
    CreditCard,
    Check,
    X,
    Eye,
    CalendarDays,
} from "lucide-react";

import api from "../../services/api";

function Referrals() {
    const [dashboard, setDashboard] = useState(null);
    const [withdrawals, setWithdrawals] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [actionLoading, setActionLoading] = useState(null);

    const [error, setError] = useState("");
    const [notification, setNotification] = useState("");

    const [selectedWithdrawal, setSelectedWithdrawal] = useState(null);

    const fetchData = useCallback(async (showLoader = true) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");

            const [dashboardResponse, withdrawalResponse] =
                await Promise.all([
                    api.get("/referrals/admin/dashboard"),
                    api.get("/referrals/admin/withdrawals"),
                ]);

            setDashboard(dashboardResponse.data);

            setWithdrawals(
                Array.isArray(withdrawalResponse.data)
                    ? withdrawalResponse.data
                    : []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load referral management data."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const showMessage = (text) => {
        setNotification(text);

        setTimeout(() => {
            setNotification("");
        }, 3500);
    };

    const formatCurrency = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const filteredWithdrawals = useMemo(() => {
        return withdrawals.filter((item) => {
            const query = search.toLowerCase();

            const matchesSearch = [
                item.id,
                item.studentName,
                item.email,
                item.upiId,
            ].some((value) =>
                String(value || "").toLowerCase().includes(query)
            );

            const matchesStatus =
                statusFilter === "ALL" ||
                item.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [withdrawals, search, statusFilter]);

    const performAction = async (id, action) => {
        if (actionLoading) return;

        try {
            setActionLoading(`${id}-${action}`);

            if (action === "approve") {
                await api.patch(
                    `/referrals/admin/withdrawals/${id}/approve`
                );

                showMessage("Withdrawal approved successfully.");
            }

            if (action === "reject") {
                const remarks = window.prompt(
                    "Enter rejection reason:"
                );

                if (remarks === null) return;

                await api.patch(
                    `/referrals/admin/withdrawals/${id}/reject`,
                    null,
                    {
                        params: {
                            remarks: remarks.trim() || "Withdrawal rejected",
                        },
                    }
                );

                showMessage("Withdrawal rejected successfully.");
            }

            if (action === "paid") {
                const confirmed = window.confirm(
                    "Have you completed and verified the UPI transfer?"
                );

                if (!confirmed) return;

                await api.patch(
                    `/referrals/admin/withdrawals/${id}/paid`
                );

                showMessage("Withdrawal marked as paid.");
            }

            setSelectedWithdrawal(null);
            await fetchData(false);

        } catch (err) {
            showMessage(
                err.response?.data?.message ||
                "Unable to complete this action."
            );
        } finally {
            setActionLoading(null);
        }
    };

    const stats = [
        {
            title: "Referred Students",
            value: dashboard?.totalReferredStudents || 0,
            icon: Users,
            color: "bg-purple-100 text-purple-700",
        },
        {
            title: "Successful Purchases",
            value: dashboard?.successfulPurchases || 0,
            icon: ShoppingBag,
            color: "bg-blue-100 text-blue-700",
        },
        {
            title: "Cashback Generated",
            value: formatCurrency(dashboard?.totalCashbackGenerated),
            icon: TrendingUp,
            color: "bg-green-100 text-green-700",
        },
        {
            title: "Cashback Paid",
            value: formatCurrency(dashboard?.totalCashbackPaid),
            icon: Wallet,
            color: "bg-indigo-100 text-indigo-700",
        },
        {
            title: "Pending Requests",
            value: dashboard?.pendingRequests || 0,
            icon: Clock,
            color: "bg-amber-100 text-amber-700",
        },
        {
            title: "Available Liability",
            value: formatCurrency(
                dashboard?.availableCashbackLiability
            ),
            icon: IndianRupee,
            color: "bg-rose-100 text-rose-700",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <LoaderCircle
                        size={35}
                        className="mx-auto animate-spin text-purple-700"
                    />
                    <p className="mt-3 text-sm text-gray-500">
                        Loading referral management...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-semibold text-purple-700">
                        UNIPROJECTS ADMIN
                    </p>

                    <h1 className="mt-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                        Referral Management
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Monitor referral earnings and manage student withdrawals.
                    </p>
                </div>

                <button
                    onClick={() => fetchData(false)}
                    disabled={refreshing}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw
                        size={17}
                        className={refreshing ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* NOTIFICATIONS */}
            {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {notification && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm text-purple-800">
                    <span>{notification}</span>
                    <button onClick={() => setNotification("")}>
                        <X size={17} />
                    </button>
                </div>
            )}

            {/* STATISTICS */}
            <section>
                <h2 className="mb-4 text-lg font-bold text-gray-900">
                    Referral Overview
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.title}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            {stat.title}
                                        </p>

                                        <h3 className="mt-3 break-words text-2xl font-extrabold text-gray-900">
                                            {stat.value}
                                        </h3>
                                    </div>

                                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.color}`}>
                                        <Icon size={23} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* REQUEST STATUS SUMMARY */}
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatusSummary
                    title="Pending"
                    value={dashboard?.pendingRequests || 0}
                    color="text-amber-700"
                    bg="bg-amber-50"
                />

                <StatusSummary
                    title="Approved"
                    value={dashboard?.approvedRequests || 0}
                    color="text-blue-700"
                    bg="bg-blue-50"
                />

                <StatusSummary
                    title="Rejected"
                    value={dashboard?.rejectedRequests || 0}
                    color="text-red-700"
                    bg="bg-red-50"
                />

                <StatusSummary
                    title="Paid"
                    value={dashboard?.paidRequests || 0}
                    color="text-green-700"
                    bg="bg-green-50"
                />
            </section>

            {/* WITHDRAWAL TABLE */}
            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Withdrawal Requests
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Review and process student cashback requests.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative">
                                <Search
                                    size={17}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                />

                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search student, email, UPI..."
                                    className="min-h-11 w-full rounded-xl border border-gray-200 py-2 pl-10 pr-4 text-sm outline-none focus:border-purple-500 sm:w-64"
                                />
                            </div>

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="min-h-11 rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-purple-500"
                            >
                                <option value="ALL">All Status</option>
                                <option value="PENDING">Pending</option>
                                <option value="APPROVED">Approved</option>
                                <option value="REJECTED">Rejected</option>
                                <option value="PAID">Paid</option>
                            </select>
                        </div>
                    </div>
                </div>

                {filteredWithdrawals.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                            <Wallet size={26} />
                        </div>

                        <h3 className="mt-4 font-bold text-gray-900">
                            No withdrawal requests found
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                            Requests will appear here when students submit them.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* DESKTOP TABLE */}
                        <div className="hidden overflow-x-auto lg:block">
                            <table className="w-full min-w-[1050px] text-left">
                                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-5 py-4">Request</th>
                                        <th className="px-5 py-4">Student</th>
                                        <th className="px-5 py-4">Amount</th>
                                        <th className="px-5 py-4">UPI ID</th>
                                        <th className="px-5 py-4">Date</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredWithdrawals.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-5 py-4 font-semibold text-gray-700">
                                                #{item.id}
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="font-semibold text-gray-900">
                                                    {item.studentName}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {item.email}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 font-bold text-gray-900">
                                                {formatCurrency(item.amount)}
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-600">
                                                {item.upiId}
                                            </td>

                                            <td className="px-5 py-4 text-xs text-gray-500">
                                                {formatDate(item.createdAt)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <StatusBadge status={item.status} />
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2">
                                                    <button
                                                        onClick={() => setSelectedWithdrawal(item)}
                                                        title="View details"
                                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-100"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <ActionButtons
                                                        item={item}
                                                        actionLoading={actionLoading}
                                                        performAction={performAction}
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* MOBILE CARDS */}
                        <div className="divide-y divide-gray-100 lg:hidden">
                            {filteredWithdrawals.map((item) => (
                                <div key={item.id} className="space-y-4 p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-gray-400">
                                                Request #{item.id}
                                            </p>

                                            <h3 className="mt-1 font-bold text-gray-900">
                                                {item.studentName}
                                            </h3>

                                            <p className="mt-1 break-all text-xs text-gray-500">
                                                {item.email}
                                            </p>
                                        </div>

                                        <StatusBadge status={item.status} />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Amount
                                            </p>
                                            <p className="mt-1 font-bold text-gray-900">
                                                {formatCurrency(item.amount)}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                UPI ID
                                            </p>
                                            <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                                                {item.upiId}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="flex items-center gap-2 text-xs text-gray-400">
                                        <CalendarDays size={14} />
                                        {formatDate(item.createdAt)}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <button
                                            onClick={() => setSelectedWithdrawal(item)}
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                        >
                                            <Eye size={15} />
                                            Details
                                        </button>

                                        <ActionButtons
                                            item={item}
                                            actionLoading={actionLoading}
                                            performAction={performAction}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                <div className="border-t border-gray-100 bg-gray-50 px-5 py-3">
                    <p className="text-xs text-gray-500">
                        Showing {filteredWithdrawals.length} of {withdrawals.length} requests
                    </p>
                </div>
            </section>

            {/* WITHDRAWAL DETAILS MODAL */}
            {selectedWithdrawal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">

                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div>
                                <h2 className="text-lg font-extrabold text-gray-900">
                                    Withdrawal Details
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Request #{selectedWithdrawal.id}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedWithdrawal(null)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-4 p-5">
                            <DetailRow
                                label="Student"
                                value={selectedWithdrawal.studentName}
                            />

                            <DetailRow
                                label="Email"
                                value={selectedWithdrawal.email}
                            />

                            <DetailRow
                                label="Withdrawal Amount"
                                value={formatCurrency(selectedWithdrawal.amount)}
                            />

                            <DetailRow
                                label="UPI ID"
                                value={selectedWithdrawal.upiId}
                            />

                            <DetailRow
                                label="Request Date"
                                value={formatDate(selectedWithdrawal.createdAt)}
                            />

                            <DetailRow
                                label="Status"
                                value={selectedWithdrawal.status}
                            />

                            <DetailRow
                                label="Admin Remarks"
                                value={selectedWithdrawal.adminRemarks || "No remarks"}
                            />

                            {selectedWithdrawal.processedAt && (
                                <DetailRow
                                    label="Processed Date"
                                    value={formatDate(selectedWithdrawal.processedAt)}
                                />
                            )}

                            <div className="pt-2">
                                <StatusBadge status={selectedWithdrawal.status} />
                            </div>

                            <ActionButtons
                                item={selectedWithdrawal}
                                actionLoading={actionLoading}
                                performAction={performAction}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ActionButtons({ item, actionLoading, performAction }) {
    if (item.status === "PENDING") {
        return (
            <>
                <button
                    onClick={() => performAction(item.id, "approve")}
                    disabled={Boolean(actionLoading)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-xs font-bold text-white hover:bg-green-700 disabled:opacity-50"
                >
                    {actionLoading === `${item.id}-approve` ? (
                        <LoaderCircle size={14} className="animate-spin" />
                    ) : (
                        <Check size={14} />
                    )}
                    Approve
                </button>

                <button
                    onClick={() => performAction(item.id, "reject")}
                    disabled={Boolean(actionLoading)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50"
                >
                    {actionLoading === `${item.id}-reject` ? (
                        <LoaderCircle size={14} className="animate-spin" />
                    ) : (
                        <X size={14} />
                    )}
                    Reject
                </button>
            </>
        );
    }

    if (item.status === "APPROVED") {
        return (
            <button
                onClick={() => performAction(item.id, "paid")}
                disabled={Boolean(actionLoading)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-purple-700 px-3 py-2 text-xs font-bold text-white hover:bg-purple-800 disabled:opacity-50"
            >
                {actionLoading === `${item.id}-paid` ? (
                    <LoaderCircle size={14} className="animate-spin" />
                ) : (
                    <CreditCard size={14} />
                )}
                Mark Paid
            </button>
        );
    }

    return null;
}

function StatusSummary({ title, value, color, bg }) {
    return (
        <div className={`rounded-xl p-4 ${bg}`}>
            <p className={`text-xs font-semibold ${color}`}>
                {title}
            </p>
            <h3 className={`mt-2 text-2xl font-extrabold ${color}`}>
                {value}
            </h3>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        PENDING: "bg-amber-100 text-amber-700",
        APPROVED: "bg-blue-100 text-blue-700",
        REJECTED: "bg-red-100 text-red-700",
        PAID: "bg-green-100 text-green-700",
    };

    return (
        <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
            {status || "UNKNOWN"}
        </span>
    );
}

function DetailRow({ label, value }) {
    return (
        <div className="flex flex-col gap-1 border-b border-gray-100 pb-3 sm:flex-row sm:justify-between">
            <span className="text-xs text-gray-500">
                {label}
            </span>

            <span className="break-all text-sm font-semibold text-gray-900 sm:text-right">
                {value}
            </span>
        </div>
    );
}

export default Referrals;
